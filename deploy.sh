#!/bin/bash

# Clothify Deployment Script
# This script helps deploy the Clothify app to Vercel or other platforms

# Build the application
echo "🏗️  Building the application..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
  echo "✅ Build successful!"
else
  echo "❌ Build failed. Please fix the errors before deploying."
  exit 1
fi

# Check if we have a Vercel CLI
if command -v vercel &> /dev/null; then
  echo "🚀 Deploying to Vercel..."
  
  # Ask if we should deploy to production
  read -p "Deploy to production? (y/n) " PROD
  if [[ $PROD =~ ^[Yy]$ ]]; then
    vercel --prod
  else
    vercel
  fi
else
  echo "ℹ️  Vercel CLI not found. You can deploy manually by following these steps:"
  echo "1. Install Vercel CLI: npm i -g vercel"
  echo "2. Run 'vercel' to deploy"
  echo ""
  echo "Alternatively, you can push to GitHub and deploy via Vercel's GitHub integration."
fi

# Reminder about environment variables
echo ""
echo "🔑 Remember to set your environment variables in your deployment platform!"
echo "   You can use the .env.local.example file as a reference." 