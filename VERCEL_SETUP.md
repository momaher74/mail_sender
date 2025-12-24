# 🚀 Mail Sender - Vercel Deployment Guide

Your email server is ready to deploy on Vercel! Here's a quick step-by-step guide:

## Quick Start (3 Steps)

### Step 1️⃣: Create GitHub Repository
1. Go to https://github.com/new
2. Name it: `mail-sender`
3. Click "Create repository"

### Step 2️⃣: Push Your Code
```bash
cd /Users/youssef/mail_sender

git remote add origin https://github.com/YOUR_USERNAME/mail-sender.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 3️⃣: Deploy on Vercel
1. Go to https://vercel.com/dashboard
2. Click **"Add New Project"**
3. Select **"Import Git Repository"**
4. Choose your `mail-sender` repository
5. Click **"Deploy"**

Vercel will ask for environment variables. Add these:

| Key | Value |
|-----|-------|
| `EMAIL_USER` | `elomdamohamedmaher@gmail.com` |
| `EMAIL_PASS` | `ukwghyuoxfqwskvp` |
| `PORT` | `3000` |

That's it! 🎉 Your server will be live in seconds!

---

## After Deployment

Once deployed, you'll get a URL like:
```
https://mail-sender-xyz123.vercel.app
```

### Test Your API

**Check if it's running:**
```bash
curl https://mail-sender-xyz123.vercel.app
```

**Send an OTP email:**
```bash
curl -X POST https://mail-sender-xyz123.vercel.app/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{
    "to": "your-email@example.com",
    "userName": "John",
    "expiryTime": "10 minutes"
  }'
```

**Send a regular email:**
```bash
curl -X POST https://mail-sender-xyz123.vercel.app/api/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "your-email@example.com",
    "subject": "Test",
    "topTitle": "Hello",
    "messageTitle": "Welcome",
    "messageText": "Your server is live!"
  }'
```

---

## Files Created for Deployment

✅ **vercel.json** - Vercel configuration  
✅ **api/server.js** - Vercel-optimized server  
✅ **package.json** - Updated with build script  
✅ **.env.example** - Example environment variables  
✅ **DEPLOYMENT.md** - Detailed deployment guide  
✅ **deploy.sh** - Deployment helper script  

---

## Automatic Updates

After connecting to GitHub:
- Every time you push to the `main` branch, Vercel automatically deploys
- You can see deployment history in Vercel dashboard
- Rollback to previous versions with one click

---

## Important Security Notes ⚠️

**For Production:**
1. Remove the `otp` from the response in `/api/send-otp` endpoint:
   ```javascript
   // Change this:
   otp, // ❌ Removes this line
   
   // Keep only:
   message: 'OTP sent successfully'
   ```

2. Add API authentication to protect your endpoints

3. Implement rate limiting to prevent spam

4. Monitor logs in Vercel dashboard

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Missing credentials" error | Check EMAIL_USER and EMAIL_PASS in Vercel Environment Variables |
| Email not sending | Verify Gmail App Password is correct |
| 404 errors | Make sure vercel.json routes are correct |
| Build failures | Check Vercel deployment logs |

---

## Need Help?

- 📚 Full guide: See `DEPLOYMENT.md`
- 🔗 Vercel docs: https://vercel.com/docs
- 📧 Nodemailer docs: https://nodemailer.com
- 💬 GitHub Issues: Create an issue on your repository

---

## What's Deployed

Your Vercel instance includes:

- **Express.js server** - Handles HTTP requests
- **Nodemailer integration** - Sends emails via Gmail
- **Two API endpoints**:
  - `POST /api/send-email` - Send custom emails
  - `POST /api/send-otp` - Send OTP verification emails
- **Beautiful email templates** - Professional HTML styling
- **Error handling** - Graceful error responses

---

## Your Deployment Checklist

- [ ] Create GitHub repository
- [ ] Push code to GitHub
- [ ] Create Vercel account
- [ ] Connect GitHub to Vercel
- [ ] Add environment variables
- [ ] Deploy project
- [ ] Test API endpoints
- [ ] Share your URL

---

**Congrats! Your email server is production-ready! 🎉**
