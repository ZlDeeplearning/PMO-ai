#!/bin/bash

echo "Starting PMO.ai development environment..."

echo "Starting backend..."
cd backend && pnpm run start:dev &
BACKEND_PID=$!

echo "Backend started with PID: $BACKEND_PID"

echo "Starting frontend..."
cd ../frontend && pnpm run dev &
FRONTEND_PID=$!

echo "Frontend started with PID: $FRONTEND_PID"

echo "Development environment is ready!"
echo "Frontend: http://localhost:5173"
echo "Backend API: http://localhost:3000/api/v1"
echo "API Docs: http://localhost:3000/api/v1/docs"

trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT TERM EXIT

wait
