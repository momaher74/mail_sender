

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

// -------------------- APP SETUP --------------------
const app = express();
app.use(cors());
app.use(express.json());

// -------------------- EMAIL TEMPLATES --------------------
const emailTemplate = ({ topTitle, messageTitle, messageText }) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #f4f6f8;
      font-family: Arial, Helvetica, sans-serif;
    }
    .container {
      max-width: 600px;
      margin: 40px auto;
      background: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }
    .header {
      background: linear-gradient(135deg, #4f46e5, #6366f1);
      color: #ffffff;
      padding: 35px;
      text-align: center;
      font-size: 26px;
      font-weight: bold;
    }
    .content {
      padding: 30px;
      color: #333;
    }
    .content h2 {
      margin-top: 0;
      color: #4f46e5;
    }
    .content p {
      font-size: 16px;
      line-height: 1.6;
    }
    .footer {
      background: #f4f6f8;
      padding: 15px;
      text-align: center;
      font-size: 12px;
      color: #777;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">${topTitle}</div>

    <div class="content">
      <h2>${messageTitle}</h2>
      <p>${messageText}</p>
    </div>

    <div class="footer">
      © ${new Date().getFullYear()} My App. All rights reserved.
    </div>
  </div>
</body>
</html>
`;

// OTP Email Template
const otpEmailTemplate = ({ otp, userName, expiryTime = '10 minutes' }) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    body {
      margin: 0;
      padding: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      min-height: 100vh;
    }
    .container {
      max-width: 500px;
      margin: 40px auto;
      background: #ffffff;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    }
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #ffffff;
      padding: 40px 30px;
      text-align: center;
    }
    .header-icon {
      font-size: 48px;
      margin-bottom: 15px;
    }
    .header h1 {
      margin: 0;
      font-size: 28px;
      font-weight: 600;
      letter-spacing: -0.5px;
    }
    .content {
      padding: 40px 30px;
      color: #2d3748;
    }
    .greeting {
      font-size: 16px;
      margin-bottom: 25px;
      line-height: 1.5;
    }
    .greeting strong {
      color: #667eea;
    }
    .otp-section {
      background: #f7fafc;
      border: 2px solid #e2e8f0;
      border-radius: 12px;
      padding: 25px;
      margin: 30px 0;
      text-align: center;
    }
    .otp-label {
      font-size: 12px;
      color: #718096;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 12px;
      display: block;
    }
    .otp-code {
      font-size: 36px;
      font-weight: 700;
      color: #667eea;
      letter-spacing: 8px;
      word-break: break-all;
      font-family: 'Courier New', monospace;
      margin: 15px 0;
    }
    .otp-note {
      font-size: 13px;
      color: #718096;
      margin-top: 15px;
      line-height: 1.5;
    }
    .warning {
      background: #fef5e7;
      border-left: 4px solid #f39c12;
      padding: 12px 15px;
      border-radius: 4px;
      margin: 20px 0;
      font-size: 13px;
      color: #7d6608;
      line-height: 1.5;
    }
    .footer {
      background: #f7fafc;
      padding: 25px 30px;
      text-align: center;
      border-top: 1px solid #e2e8f0;
    }
    .footer-text {
      font-size: 12px;
      color: #718096;
      margin: 8px 0;
      line-height: 1.6;
    }
    .footer-brand {
      font-size: 11px;
      color: #a0aec0;
      margin-top: 15px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .divider {
      height: 1px;
      background: #e2e8f0;
      margin: 20px 0;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="header-icon">🔐</div>
      <h1>Verify Your Identity</h1>
    </div>

    <div class="content">
      <div class="greeting">
        Hello <strong>${userName}</strong>,
      </div>

      <p style="font-size: 15px; line-height: 1.6; color: #4a5568;">
        We've received a request to verify your account. Use the code below to complete your verification.
      </p>

      <div class="otp-section">
        <span class="otp-label">Your One-Time Password</span>
        <div class="otp-code">${otp}</div>
        <div class="otp-note">
          This code will expire in <strong>${expiryTime}</strong>
        </div>
      </div>

      <div class="warning">
        ⚠️ <strong>Security Notice:</strong> Never share this code with anyone. Our team will never ask for your OTP.
      </div>

      <p style="font-size: 14px; color: #718096; line-height: 1.6;">
        If you didn't request this code, please ignore this email or contact our support team immediately.
      </p>
    </div>

    <div class="footer">
      <div class="divider"></div>
      <div class="footer-text">
        Need help? Contact our support team at <strong>support@myapp.com</strong>
      </div>
      <div class="footer-text">
        Thank you for trusting us!
      </div>
      <div class="footer-brand">
        © ${new Date().getFullYear()} My App. All rights reserved.
      </div>
    </div>
  </div>
</body>
</html>
`;

// -------------------- MAIL CONFIG --------------------
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Gmail App Password
  },
});

// -------------------- HELPER FUNCTION --------------------
// Generate a random 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// -------------------- API ROUTES --------------------

// Regular Email Route
app.post('/api/send-email', async (req, res) => {
  const { to, subject, topTitle, messageTitle, messageText } = req.body;

  try {
    if (!to || !subject || !topTitle || !messageTitle || !messageText) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, subject, topTitle, messageTitle, messageText',
      });
    }

    await transporter.sendMail({
      from: `"My App" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: emailTemplate({
        topTitle,
        messageTitle,
        messageText,
      }),
    });

    res.json({
      success: true,
      message: 'Email sent successfully',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: 'Email failed',
    });
  }
});

// OTP Email Route
app.post('/api/send-otp', async (req, res) => {
  try {
    const { to, userName = 'User', expiryTime = '10 minutes' } = req.body;

    // Validate email
    if (!to) {
      return res.status(400).json({
        success: false,
        error: 'Missing required field: to (email address)',
      });
    }

    // Generate OTP
    const otp = generateOTP();

    // Send OTP email
    await transporter.sendMail({
      from: `"My App" <${process.env.EMAIL_USER}>`,
      to,
      subject: 'Your One-Time Password (OTP) - Verify Your Account',
      html: otpEmailTemplate({
        otp,
        userName,
        expiryTime,
      }),
    });

    res.json({
      success: true,
      message: 'OTP sent successfully',
      otp, // For development/testing only. Remove in production!
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: 'Failed to send OTP email',
    });
  }
});

// -------------------- SERVER START --------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);

  // -------------------- AUTO TEST (OPTIONAL) --------------------
  // Runs once when server starts
  testEmail();
});

// -------------------- TEST FUNCTION --------------------
async function testEmail() {
  try {
    const response = await fetch('http://localhost:3000/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: 'recipient@example.com',
        subject: 'Test Email',
        topTitle: 'Welcome 👋',
        messageTitle: 'Everything works!',
        messageText:
          'This email was sent using a SINGLE FILE Node.js email API.',
      }),
    });

    const data = await response.json();
    console.log('Test Response:', data);
  } catch (error) {
    console.error('Test Error:', error);
  }
}
