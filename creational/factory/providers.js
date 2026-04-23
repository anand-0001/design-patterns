// providers
const Notification = require("./base");

class EmailNotification extends Notification {
    
    constructor(to, subject, message) {
        super();
        this.to = to;
        this.subject = subject;
        this.message = message;
    }

    // Must implement
    send() {
        this.validate({ to: this.to });
        console.log(`📧 Email sent to ${this.to}`);
        console.log(`Subject: ${this.subject}`);
        this.logSuccess();           // Using method from base class
    }

    // Must implement
    getType() {
        return "EMAIL";
    }
}

class SMSNotification extends Notification {
    constructor(to, message) {
        super();
        this.to = to;
        this.message = message;
    }

    // Must implement
    send() {
        this.validate({ to: this.to });
        console.log(`📧 SMS sent to ${this.to}`);
        this.logSuccess();           // Using method from base class
    }

    // Must implement
    getType() {
        return "SMS";
    }
}

class PushNotification extends Notification {
    constructor(to, message) {
        super();
        this.to = to;
        this.message = message;
    }

        // Must implement
        send() {
            this.validate({ to: this.to });
            console.log(`📧 Push sent to ${this.to}`);
            this.logSuccess();           // Using method from base class
        }
    
        // Must implement
        getType() {
            return "PUSH";
        }
}

// New one - Easy to add without changing factory
class WhatsAppNotification extends Notification {
    constructor(to, message) {
        super();
        this.to = to;
        this.message = message;
    }

        // Must implement
        send() {
            this.validate({ to: this.to });
            console.log(`📧 Whatsapp sent to ${this.to}`);
            this.logSuccess();           // Using method from base class
        }
    
        // Must implement
        getType() {
            return "WHATSAPP";
        }
}

module.exports = {
    EmailNotification,
    WhatsAppNotification,
    PushNotification,
    SMSNotification
}