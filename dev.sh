#!/bin/bash

# Check if tmux is installed
if ! command -v tmux &> /dev/null; then
    echo "tmux is not installed. Please install it first:"
    echo "  macOS: brew install tmux"
    echo "  Ubuntu: sudo apt-get install tmux"
    echo "  Other: Check your package manager"
    exit 1
fi

# Kill existing session if it exists
tmux kill-session -t mapspot 2>/dev/null

# Create new tmux session
tmux new-session -d -s mapspot

# Create backend window
tmux rename-window -t mapspot:0 'backend'
tmux send-keys -t mapspot:backend 'cd backend && npm run dev' Enter

# Create frontend window
tmux new-window -t mapspot -n 'frontend'
tmux send-keys -t mapspot:frontend 'cd frontend && npm start' Enter

# Create logs window (optional)
tmux new-window -t mapspot -n 'info'
tmux send-keys -t mapspot:info 'echo "=== 🗺️  MapSpot Development Environment ===" && echo "" && echo "🖥️  Backend: http://localhost:3001" && echo "🌐 Frontend: http://localhost:3000" && echo "📊 API Health: http://localhost:3001/api/health" && echo "" && echo "⌨️  tmux Commands:" && echo "   Ctrl+B then [0|1|2] - Switch between windows" && echo "   Ctrl+B then d       - Detach from session" && echo "" && echo "🔧 Management:" && echo "   tmux attach -t mapspot    - Reattach to session" && echo "   tmux kill-session -t mapspot - Stop all servers" && echo "" && echo "📚 Documentation: Check README.md for more info"' Enter

# Attach to the session
echo "🚀 Starting MapSpot development environment..."
echo ""
echo "🖥️  Backend: http://localhost:3001"
echo "🌐 Frontend: http://localhost:3000"
echo "📊 Health Check: http://localhost:3001/api/health"
echo ""
echo "⌨️  tmux Commands:"
echo "  Ctrl+B then 0: Backend logs"
echo "  Ctrl+B then 1: Frontend logs" 
echo "  Ctrl+B then 2: Info window"
echo "  Ctrl+B then d: Detach from session"
echo ""
echo "🔧 Management:"
echo "  tmux attach -t mapspot: Reattach to session"
echo "  tmux kill-session -t mapspot: Stop all servers"
echo ""

tmux attach-session -t mapspot
