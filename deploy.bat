@echo off
echo 🚀 Starting deployment of Avatar Banker Buddy...

echo 📦 Building Docker image...
docker build -t avatar-banker-buddy:latest .

if %errorlevel% neq 0 (
    echo ❌ Docker build failed!
    exit /b 1
)

echo ✅ Docker image built successfully!

echo 🛑 Stopping existing container...
docker stop avatar-banker-buddy 2>nul
docker rm avatar-banker-buddy 2>nul

echo 🏃 Starting new container...
docker run -d --name avatar-banker-buddy -p 80:80 --restart unless-stopped avatar-banker-buddy:latest

if %errorlevel% neq 0 (
    echo ❌ Failed to start container!
    exit /b 1
)

echo ✅ Container started successfully!
echo 🌐 Application is available at: http://localhost
echo 📊 Container status:
docker ps | findstr avatar-banker-buddy

echo 🎉 Deployment completed successfully!
pause
