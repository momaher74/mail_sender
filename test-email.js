// Example: Testing the email API

const testEmail = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: 'recipient@example.com',
        subject: 'Test Email from Nodemailer',
        text: 'This is a plain text email',
        html: '<h1>Hello!</h1><p>This is an <strong>HTML</strong> email.</p>'
      })
    });

    const data = await response.json();
    console.log('Response:', data);
  } catch (error) {
    console.error('Error:', error);
  }
};

// Run the test
testEmail();
