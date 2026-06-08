#!/bin/bash

# Vue Admin Panel Boilerplate Setup Script
# Usage: ./setup.sh

set -e

echo "🚀 Setting up Vue Admin Panel"
echo "================================================"

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found."
    echo ""
    echo "Install nvm first:"
    echo "  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash"
    echo ""
    echo "Then restart terminal and run:"
    echo "  nvm install 22"
    echo "  nvm alias default 22"
    echo ""
    exit 1
fi

echo "✓ Node.js $(node -v) detected"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "================================================"
echo "✅ Setup complete!"
echo ""
echo "Start development server:"
echo "  npm run dev"
echo ""
echo "Optional - Run with PM2:"
echo "  npm install -g pm2"
echo "  pm2 start npm --name vue-admin -- run dev"
echo ""
