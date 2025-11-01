#!/bin/bash

# Docker deployment script for Avatar Banker Buddy
# This script builds and runs the Docker container

echo "🚀 Starting deployment of Avatar Banker Buddy..."

# Build the Docker image
echo "📦 Building Docker image..."
docker build -t avatar-banker-buddy:latest .

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Docker image built successfully!"
else
    echo "❌ Docker build failed!"
    exit 1
fi

# Stop and remove existing container if it exists
echo "🛑 Stopping existing container..."
docker stop avatar-banker-buddy 2>/dev/null || true
docker rm avatar-banker-buddy 2>/dev/null || true

# Run the new container
echo "🏃 Starting new container..."
docker run -d \
    --name avatar-banker-buddy \
    -p 80:80 \
    --restart unless-stopped \
    avatar-banker-buddy:latest

# Check if container is running
if [ $? -eq 0 ]; then
    echo "✅ Container started successfully!"
    echo "🌐 Application is available at: http://localhost"
    echo "📊 Container status:"
    docker ps | grep avatar-banker-buddy
else
    echo "❌ Failed to start container!"
    exit 1
fi

echo "🎉 Deployment completed successfully!"
