// checkoutService.js
const PaymentAdapter = require('./modernPaymentProcessor');

class CheckoutService {

    async processCheckout(order) {
        console.log("\n🚀 Starting checkout process...");

        const adapter = new PaymentAdapter();

        const paymentResult = adapter.processPayment({
            amount: order.totalAmount,
            cardNumber: "4111111111111111",
            cvv: "123",
            expiryDate: "12/28"
        });

        console.log("\n✅ Final Result from Adapter:");
        console.log(paymentResult);

        return paymentResult;
    }
}

module.exports = new CheckoutService();