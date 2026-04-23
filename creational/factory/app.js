// app.js
const NotificationFactory = require('./factory');

// Step 3: Create different notification senders using factory
const emailSender = NotificationFactory.createNotification('email', {
    to: "anand@example.com",
    subject: "Welcome to Our App!",
    message: "Thank you for joining us."
});

const smsSender = NotificationFactory.createNotification('sms', {
    to: "9876543210",
    message: "Your OTP is 456789"
});

const pushSender = NotificationFactory.createNotification('push', {
    to: "user_123",
    message: "You have a new message!"
});

const whatsappSender = NotificationFactory.createNotification('whatsapp', {
    to: "xxxxx-xxxxx",
    message: "You have a new whatsapp message!"
});

// Step 4: Send notifications
console.log("=== Sending Notifications ===\n");

emailSender.send();
smsSender.send();
pushSender.send();
whatsappSender.send();

console.log("\nAll notifications sent successfully!");