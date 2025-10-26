#!/bin/bash

# Blue Ocean Explorer - Railway Deployment Script
# This script will deploy the application to Railway

echo "🚀 Starting Railway deployment..."

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "❌ Railway CLI not found. Installing..."
    npm install -g @railway/cli
fi

# Check if user is logged in
if ! railway whoami &> /dev/null; then
    echo "❌ Not logged in to Railway. Please run 'railway login' first."
    echo "   Then run this script again."
    exit 1
fi

# Build the application
echo "📦 Building application..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please fix the errors and try again."
    exit 1
fi

# Deploy to Railway
echo "🚀 Deploying to Railway..."
railway up

if [ $? -eq 0 ]; then
    echo "✅ Successfully deployed to Railway!"
    echo "🌐 Your app should be available at the URL provided by Railway."
else
    echo "❌ Deployment failed. Please check the errors above."
    exit 1
fi
