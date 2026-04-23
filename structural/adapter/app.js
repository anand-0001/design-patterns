// app.js
const checkoutService = require('./checkoutService');

const order = {
    totalAmount: 2499,
    customerName: "Anand"
};

checkoutService.processCheckout(order);