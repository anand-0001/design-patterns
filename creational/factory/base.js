// base.js  (Notification Base Class)
class Notification {
    
    // Core method that every notification must implement
    send() {
        throw new Error("send() method must be implemented");
    }

    // Additional common methods
    getType() {
        throw new Error("getType() method must be implemented");
    }

    validate(data) {
        if (!data || !data.to) {
            throw new Error("Recipient 'to' is required");
        }
        return true;
    }

    logSuccess() {
        console.log(`[${this.getType()}] Notification processed successfully`);
    }
}

module.exports = Notification;