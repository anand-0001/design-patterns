// NotificationFactory.js  → Much better version
const Providers = require('./providers');

class NotificationFactory {
    constructor() {
        this.notificationTypes = new Map();
    }

    // Register new notification types (Open for Extension)
    register(type, notificationClass) {
        this.notificationTypes.set(type.toLowerCase(), notificationClass);
    }

    createNotification(type, data) {
        const NotificationClass = this.notificationTypes.get(type.toLowerCase());

        if (!NotificationClass) {
            throw new Error(`Unknown notification type: ${type}`);
        }

        return new NotificationClass(...Object.values(data));
    }
}

const Factory = new NotificationFactory();

// Step 2: Register providers (only once)
Factory.register('email', Providers.EmailNotification);
Factory.register('sms', Providers.SMSNotification);
Factory.register('push', Providers.PushNotification);
Factory.register('whatsapp', Providers.WhatsAppNotification);

module.exports = Factory;