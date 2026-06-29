const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Ensure data folder and messages.json exists
const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}
if (!fs.existsSync(MESSAGES_FILE)) {
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2), 'utf8');
}


// Contact Form Endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  // Server-side validation
  if (!name || !email || !message) {
    return res.status(400).json({ 
      success: false, 
      message: "Please fill in all required fields (Name, Email, and Message)." 
    });
  }

  // Basic email regex validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      success: false, 
      message: "Please provide a valid email address." 
    });
  }

  const newMessage = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    subject: (subject || "No Subject").trim(),
    message: message.trim(),
    timestamp: new Date().toISOString()
  };

  try {
    // Read current messages
    const data = fs.readFileSync(MESSAGES_FILE, 'utf8');
    const messages = JSON.parse(data || '[]');
    messages.push(newMessage);

    // Save to file
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf8');

    // Simulate sending email log
    console.log("==================================================");
    console.log(`📧 Simulated Email Notification Sent!`);
    console.log(`From: ${newMessage.name} <${newMessage.email}>`);
    console.log(`Subject: [Portfolio Contact] ${newMessage.subject}`);
    console.log(`Message Body:`);
    console.log(`--------------------------------------------------`);
    console.log(newMessage.message);
    console.log("==================================================");

    res.status(200).json({ 
      success: true, 
      message: "Thank you for reaching out! Your message has been saved successfully." 
    });
  } catch (error) {
    console.error("Error saving message:", error);
    res.status(500).json({ 
      success: false, 
      message: "Internal Server Error. We couldn't save your message. Please try again later." 
    });
  }
});

// Fallback for SPA or simple routes (redirect to home)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Portfolio server is live and running on http://localhost:${PORT}`);
});
