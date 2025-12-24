# Email Sender Server

A simple Node.js server for sending emails using Nodemailer and Gmail.

## Setup

1. Install dependencies:
```bash
npm install
```

2. The `.env` file is already configured with your Gmail credentials.

3. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Health Check
- **GET** `/`
- Returns server status and available endpoints

### Send Regular Email
- **POST** `/api/send-email`
- **Body** (JSON):
```json
{
  "to": "recipient@example.com",
  "subject": "Your subject here",
  "topTitle": "Email Header Title",
  "messageTitle": "Message Title",
  "messageText": "Message content here"
}
```

### Send OTP Email
- **POST** `/api/send-otp`
- **Body** (JSON):
```json
{
  "to": "recipient@example.com",
  "userName": "John Doe",
  "expiryTime": "10 minutes"
}
```
- **Response** (includes generated OTP for testing):
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "otp": "123456"
}
```

## Example Usage

### Send Regular Email with cURL:
```bash
curl -X POST http://localhost:3000/api/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "subject": "Test Email",
    "topTitle": "Welcome",
    "messageTitle": "Hello User",
    "messageText": "This is a test email"
  }'
```

### Send OTP Email with cURL:
```bash
curl -X POST http://localhost:3000/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "userName": "John Doe",
    "expiryTime": "10 minutes"
  }'
```

### Using JavaScript (fetch) - OTP:
```javascript
fetch('http://localhost:3000/api/send-otp', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    to: 'recipient@example.com',
    userName: 'John Doe',
    expiryTime: '10 minutes'
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

## Notes

- Make sure "Less secure app access" is enabled for your Gmail account, or use an App Password (which you're already using).
- The server runs on port 3000 by default (configurable in `.env`).
