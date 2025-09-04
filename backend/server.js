const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// SQLite database connection
const dbPath = process.env.NODE_ENV === 'production' 
  ? path.join('/app/data', 'database.sqlite')
  : path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log(`Connected to SQLite database at ${dbPath}`);
  }
});

// Create table if it doesn't exist
const initDatabase = async () => {
  return new Promise((resolve, reject) => {
    db.run(`
      CREATE TABLE IF NOT EXISTS locations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        latitude REAL NOT NULL,
        longitude REAL NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) {
        console.error('Error creating table:', err.message);
        reject(err);
      } else {
        console.log('Database initialized successfully');
        resolve();
      }
    });
  });
};

// Routes
app.get('/api/locations', (req, res) => {
  db.all('SELECT * FROM locations ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      console.error('Error fetching locations:', err.message);
      res.status(500).json({ error: 'Internal server error' });
    } else {
      res.json(rows);
    }
  });
});

app.post('/api/locations', (req, res) => {
  const { name, latitude, longitude } = req.body;
  
  if (!name || !latitude || !longitude) {
    return res.status(400).json({ error: 'Name, latitude, and longitude are required' });
  }

  db.run(
    'INSERT INTO locations (name, latitude, longitude) VALUES (?, ?, ?)',
    [name, latitude, longitude],
    function(err) {
      if (err) {
        console.error('Error adding location:', err.message);
        res.status(500).json({ error: 'Internal server error' });
      } else {
        db.get('SELECT * FROM locations WHERE id = ?', [this.lastID], (err, row) => {
          if (err) {
            console.error('Error fetching inserted location:', err.message);
            res.status(500).json({ error: 'Internal server error' });
          } else {
            res.status(201).json(row);
          }
        });
      }
    }
  );
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(port, async () => {
  console.log(`Server running on port ${port}`);
  await initDatabase();
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...');
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});
