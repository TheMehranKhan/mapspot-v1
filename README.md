# 🗺️ MapSpot

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg)](https://www.typescriptlang.org/)
[![SQLite](https://img.shields.io/badge/SQLite-3+-orange.svg)](https://sqlite.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)

> **A beautiful, lightweight location sharing platform built with React, Node.js, and interactive Leaflet maps**

MapSpot is an open-source web application that allows users to share their locations on an interactive map. Perfect for community building, event coordination, or simply showcasing beautiful places around the world.

https://themehrankhan.hashnode.dev/building-mapspot-a-modern-location-sharing-platform-with-react-nodejs-and-interactive-maps?showSharer=true

## ✨ Features

- 🗺️ **Interactive Maps** - Beautiful Leaflet maps with OpenStreetMap tiles
- 📍 **Easy Location Sharing** - Click anywhere on the map to add your spot
- 💾 **Lightweight Database** - SQLite for simple, portable data storage
- 🚀 **Modern Stack** - React + TypeScript + Node.js + Express
- 🐳 **Docker Ready** - One-command deployment with Docker Compose
- 🔧 **Developer Friendly** - tmux development environment with hot reload
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- 🌍 **Real-time Updates** - See new locations appear instantly
- 🎨 **Clean UI** - Minimalist, intuitive interface

## 🚀 Quick Start

### 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [tmux](https://github.com/tmux/tmux) (for development)
- [Docker](https://www.docker.com/) (for production deployment)

### 🛠️ Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/mapspot.git
   cd mapspot
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd backend && npm install
   
   # Frontend
   cd ../frontend && npm install
   ```

3. **Start development environment**
   ```bash
   npm run dev
   ```

This opens a tmux session with:
- 🖥️ Backend server on `http://localhost:3001`
- 🌐 Frontend server on `http://localhost:3000`
- 📊 Separate log windows for easy debugging

### 🐳 Production Deployment

Deploy with Docker in seconds:

```bash
# Build and start
npm run docker:build
npm run docker:up

# View logs
npm run docker:logs

# Stop services
npm run docker:down
```

Access your application at `http://localhost`

## 🏗️ Architecture

MapSpot follows a clean, modern architecture:

```
mapspot/
├── 🔧 backend/              # Express.js API server
│   ├── server.js           # Main server file
│   ├── database.sqlite     # SQLite database
│   └── Dockerfile         # Backend container
├── 🎨 frontend/            # React TypeScript app
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── HomePage.tsx    # Map display
│   │   │   └── SubmitPage.tsx  # Location submission
│   │   └── config.ts       # API configuration
│   └── Dockerfile         # Frontend container
├── 🐳 docker-compose.yml   # Multi-container deployment
├── 🚀 dev.sh              # Development script
└── 📚 README.md
```

## 🎯 Usage

1. **🏠 Home Page** - View all shared locations on an interactive map
2. **📍 Submit Location** - Add your location by clicking on the map
3. **🔍 Explore** - Click markers to see location details and timestamps

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Backend server port | `3001` |
| `NODE_ENV` | Environment mode | `development` |

### Database

MapSpot uses SQLite with the following schema:

```sql
CREATE TABLE locations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 🛠️ API Reference

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/locations` | GET | Retrieve all locations |
| `/api/locations` | POST | Submit new location |
| `/api/health` | GET | Health check |

### Submit Location Example

```bash
curl -X POST http://localhost:3001/api/locations \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "latitude": 37.7749,
    "longitude": -122.4194
  }'
```

## 🤝 Contributing

We love contributions! Here's how you can help:

1. **🍴 Fork the repository**
2. **🌟 Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **💫 Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **🚀 Push to the branch** (`git push origin feature/amazing-feature`)
5. **🎉 Open a Pull Request**

### 🐛 Bug Reports

Found a bug? Please open an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Environment details

### 💡 Feature Requests

Have an idea? We'd love to hear it! Open an issue with:
- Clear description of the feature
- Use case and benefits
- Possible implementation approach

## 📋 Development Commands

```bash
# Development
npm run dev                 # Start tmux development environment
npm run build              # Build frontend for production

# Docker
npm run docker:build       # Build Docker images
npm run docker:up          # Start containers
npm run docker:down        # Stop containers
npm run docker:logs        # View container logs

# tmux Navigation
Ctrl+B then 0              # Backend logs
Ctrl+B then 1              # Frontend logs
Ctrl+B then d              # Detach session
```

## 🧪 Testing

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# E2E tests
npm run test:e2e
```

## 📦 Built With

- **Frontend**: [React](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/) + [Leaflet](https://leafletjs.com/)
- **Backend**: [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/)
- **Database**: [SQLite](https://sqlite.org/)
- **Maps**: [OpenStreetMap](https://www.openstreetmap.org/) + [Leaflet](https://leafletjs.com/)
- **Deployment**: [Docker](https://www.docker.com/) + [Docker Compose](https://docs.docker.com/compose/)
- **Development**: [tmux](https://github.com/tmux/tmux) + [nodemon](https://nodemon.io/)

## 🚧 Roadmap

- [ ] 🔐 User authentication and profiles
- [ ] 🏷️ Location categories and tags
- [ ] 🔍 Search and filtering
- [ ] 📱 Progressive Web App (PWA)
- [ ] 🌐 Multi-language support
- [ ] 📊 Analytics dashboard
- [ ] 🔄 Real-time updates with WebSockets
- [ ] 📸 Photo uploads for locations
- [ ] 🗺️ Custom map styles
- [ ] 📤 Export/import functionality

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Leaflet](https://leafletjs.com/) for the amazing mapping library
- [OpenStreetMap](https://www.openstreetmap.org/) contributors for map data
- [React](https://reactjs.org/) team for the excellent framework
- All contributors who help make MapSpot better

## 📞 Support

- 📧 **Email**: your.email@example.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/yourusername/mapspot/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/yourusername/mapspot/discussions)

---

<p align="center">
  <strong>⭐ Star this repository if you find it helpful!</strong><br>
  Made with ❤️ by <a href="https://github.com/yourusername">Your Name</a>
</p>
