#!/bin/bash

# 🚀 Mail Sender - Quick Deployment Script
# This script helps you deploy to Vercel

echo "🚀 Mail Sender Deployment Helper"
echo "=================================="
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: Email server with OTP"
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already exists"
fi

echo ""
echo "📋 Next steps:"
echo "1. Create a GitHub repository at https://github.com/new"
echo "2. Push your code:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/mail-sender.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3. Go to https://vercel.com/dashboard"
echo "4. Click 'Add New Project' and import your GitHub repository"
echo "5. Add these environment variables:"
echo "   - EMAIL_USER: elomdamohamedmaher@gmail.com"
echo "   - EMAIL_PASS: ukwghyuoxfqwskvp"
echo "   - PORT: 3000"
echo ""
echo "6. Click 'Deploy'"
echo ""
echo "📚 For detailed instructions, see DEPLOYMENT.md"
echo ""
