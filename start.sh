#!/bin/bash

echo "Setting up Task Manager with SQLite Database..."

# Start the server in the background
echo "Starting backend server..."
node server.js &
SERVER_PID=$!

# Wait a moment for server to start
sleep 3

# Start the frontend
echo "Starting frontend..."
npm run dev

# When frontend exits, kill the server
kill $SERVER_PID
