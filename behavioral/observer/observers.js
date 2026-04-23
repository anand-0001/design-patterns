class EmailObserver {
    update(order) {
        console.log(`📧 EmailObserver: Sending email - Order #${order.id} is now ${order.status}`);
    }
}

class SMSObserver {
    update(order) {
        console.log(`📱 SMSObserver: Sending SMS - Order #${order.id} status: ${order.status}`);
    }
}

class AdminObserver {
    update(order) {
        console.log(`👨‍💼 AdminObserver: Dashboard updated for Order #${order.id}`);
    }
}

module.exports = {
    EmailObserver,
    SMSObserver,
    AdminObserver
}