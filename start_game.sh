#!/bin/bash
# Startup script for Epic D&D Adventure Game

echo "╔══════════════════════════════════════════════════════╗"
echo "║   Epic D&D Adventure Game - AI Edition              ║"
echo "╚══════════════════════════════════════════════════════╝"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

echo "✓ Python found: $(python3 --version)"

# Check if requirements are installed
if ! python3 -c "import flask" 2>/dev/null; then
    echo "📦 Installing Python dependencies..."
    pip install -r requirements.txt
fi

echo "✓ Dependencies installed"

# Check for API key (optional)
if [ -z "$ANTHROPIC_API_KEY" ]; then
    echo "⚠️  ANTHROPIC_API_KEY not set - using enhanced fallback stories"
    echo "   (For full AI capabilities, set: export ANTHROPIC_API_KEY='your-key')"
else
    echo "✓ AI API key detected - full AI mode enabled"
fi

echo ""
echo "🚀 Starting game server..."
echo ""

# Start the server
python3 server.py &
SERVER_PID=$!

# Wait a moment for server to start
sleep 2

# Open the game in browser (works on most Linux systems with xdg-open)
if command -v xdg-open &> /dev/null; then
    cd web
    python3 -m http.server 8000 &
    WEB_PID=$!
    sleep 1
    echo ""
    echo "╔══════════════════════════════════════════════════════╗"
    echo "║   🎮 Game is ready!                                  ║"
    echo "║                                                      ║"
    echo "║   Open in browser: http://localhost:8000            ║"
    echo "║   API Server: http://localhost:5000                 ║"
    echo "║                                                      ║"
    echo "║   Press Ctrl+C to stop                              ║"
    echo "╚══════════════════════════════════════════════════════╝"
    
    # Try to open browser
    xdg-open "http://localhost:8000" 2>/dev/null || true
    
    # Wait for Ctrl+C
    trap "kill $SERVER_PID $WEB_PID 2>/dev/null; echo ''; echo 'Game stopped. Goodbye!'; exit" INT
    wait
else
    echo ""
    echo "╔══════════════════════════════════════════════════════╗"
    echo "║   🎮 Server is running!                              ║"
    echo "║                                                      ║"
    echo "║   Open web/index.html in your browser               ║"
    echo "║   Or serve with: cd web && python3 -m http.server   ║"
    echo "║                                                      ║"
    echo "║   Press Ctrl+C to stop                              ║"
    echo "╚══════════════════════════════════════════════════════╝"
    
    trap "kill $SERVER_PID 2>/dev/null; echo ''; echo 'Server stopped. Goodbye!'; exit" INT
    wait
fi
