# Deploying to Vercel

Follow these steps to deploy your email server to Vercel:

## Prerequisites
- A [Vercel account](https://vercel.com) (sign up with GitHub, GitLab, or Bitbucket)
- Git installed on your machine
- Your Gmail credentials ready

## Step 1: Initialize Git Repository

```bash
cd /Users/youssef/mail_sender
git init
git add .
git commit -m "Initial commit: Email server with OTP"
```

## Step 2: Push to GitHub

1. Create a new repository on [GitHub](https://github.com/new)
   - Name it `mail-sender`
   - Do NOT initialize with README (we already have one)

2. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/mail-sender.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Vercel

### Option A: Using Vercel CLI (Recommended)

1. Install Vercel CLI globally:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts:
   - Link to existing project or create new one
   - Confirm project settings
   - Add environment variables when asked

### Option B: Using Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Import your GitHub repository
4. Select the project settings
5. Add environment variables (see below)
6. Click "Deploy"

## Step 4: Add Environment Variables

In Vercel Dashboard:
1. Go to your project settings → **Environment Variables**
2. Add these variables:

| Variable Name | Value |
|---|---|
| `EMAIL_USER` | `elomdamohamedmaher@gmail.com` |
| `EMAIL_PASS` | `ukwghyuoxfqwskvp` |
| `PORT` | `3000` |

3. Redeploy to apply changes

## Step 5: Test Your Deployment

Once deployed, Vercel will give you a URL like: `https://mail-sender-xxxxx.vercel.app`

Test your endpoints:

### Test Health Check:
```bash
curl https://your-vercel-url.vercel.app
```

### Test Send Email:
```bash
curl -X POST https://your-vercel-url.vercel.app/api/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "subject": "Test Email",
    "topTitle": "Welcome",
    "messageTitle": "Success!",
    "messageText": "Your server is deployed on Vercel!"
  }'
```

### Test Send OTP:
```bash
curl -X POST https://your-vercel-url.vercel.app/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "userName": "John Doe",
    "expiryTime": "10 minutes"
  }'
```

## Project Structure on Vercel

```
mail-sender/
├── api/
│   └── server.js          # Main API handler
├── vercel.json            # Vercel configuration
├── package.json           # Dependencies
├── .env.example           # Example env file
├── README.md              # Documentation
└── .gitignore             # Git ignore file
```

## Important Notes

- ✅ The `vercel.json` file configures Vercel to use Node.js runtime
- ✅ All routes are redirected to `server.js`
- ✅ Environment variables are secure and never exposed
- ✅ Your Gmail credentials are encrypted by Vercel
- ⚠️ Remove `otp` from response in production for security!

## Automatic Deployments

After linking to GitHub:
- Every push to `main` branch will automatically deploy
- Vercel will show deployment status on your GitHub PR

## Troubleshooting

**Issue: EAUTH error**
- Check that `EMAIL_USER` and `EMAIL_PASS` are correct in Environment Variables
- Verify Gmail App Password is set (not regular password)

**Issue: Deployment fails**
- Check build logs in Vercel dashboard
- Ensure `package.json` has correct dependencies
- Make sure `vercel.json` is properly formatted

**Issue: Email not sending**
- Verify Gmail SMTP settings are enabled
- Check email logs in Vercel dashboard
- Test with a valid recipient email

## Production Recommendations

Before going live:

1. **Remove OTP from response:**
   ```javascript
   // Remove this line from /api/send-otp response:
   otp, // ❌ Remove in production
   ```

2. **Add rate limiting** to prevent spam

3. **Add authentication** to protect your API endpoints

4. **Enable error logging** for monitoring

5. **Use environment-specific settings**

## Support

For more help:
- [Vercel Documentation](https://vercel.com/docs)
- [Nodemailer Documentation](https://nodemailer.com)
- Check Vercel Dashboard logs for errors
