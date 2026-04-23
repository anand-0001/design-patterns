
class InventoryService {
    async checkStock(items) {
        console.log("📦 InventoryService: Checking stock...");
        // Simulate stock check
        for (let item of items) {
            console.log(`   Checking ${item.quantity} x ${item.name}`);
        }
        return true; // Assume stock is available
    }

    async reduceStock(items) {
        console.log("📦 InventoryService: Reducing stock...");
        return true;
    }
}


class PaymentService {
    async processPayment(order) {
        console.log(`💰 PaymentService: Processing payment of ₹${order.totalAmount}...`);
        // Simulate payment processing
        return {
            success: true,
            transactionId: "PAY_" + Date.now()
        };
    }
}


class EmailService {
    async sendOrderConfirmation(order) {
        console.log(`📧 EmailService: Sending order confirmation to ${order.customerEmail}`);
        return true;
    }
}


class NotificationService {
    async sendOrderPlacedNotification(userId, orderId) {
        console.log(`🔔 NotificationService: Sending push notification to user ${userId}`);
        return true;
    }
}


module.exports = {
    InventoryService: new InventoryService(),
    PaymentService: new PaymentService(),
    EmailService: new EmailService(),
    NotificationService: new NotificationService()
}