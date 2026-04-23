// app.js
const Order = require('./order');
const Observers = require('./observers');

async function main() {
    const order = new Order("ORD_1001", 4999);

    // Attach multiple observers
    const emailObs = new Observers.EmailObserver();
    const smsObs = new Observers.SMSObserver();
    const adminObs = new Observers.AdminObserver();

    order.addObserver(emailObs);
    order.addObserver(smsObs);
    order.addObserver(adminObs);

    // Change status → All observers get notified automatically
    order.setStatus("Confirmed");

    console.log("\n--- Changing status again ---\n");
    order.setStatus("Shipped");
}

main();