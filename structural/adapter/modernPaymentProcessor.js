// paymentAdapter.js
const LegacyPaymentGateway = require('./legacyPaymentGateway');

class PaymentAdapter {

    constructor() {
        this.legacyGateway = new LegacyPaymentGateway();
        console.log("🔄 PaymentAdapter: Created with Legacy Gateway");
    }

    // New clean interface that our modern code wants to use
    processPayment(paymentRequest) {
        console.log("\n🔀 Adapter: Converting modern request to legacy format...");

        const { amount, cardNumber, cvv, expiryDate, currency = "INR" } = paymentRequest;

        // Adapt: Convert new format → old format and call legacy method
        const legacyResult = this.legacyGateway.makePayment(
            amount,
            cardNumber,
            cvv,
            expiryDate
        );

        console.log("🔀 Adapter: Converting legacy response to modern format...");

        // Adapt: Convert old response → new clean response
        return {
            success: legacyResult.success,
            transactionId: legacyResult.txId,
            amount: amount,
            currency: currency,
            status: legacyResult.status,
            gateway: "Razorpay (via Adapter)",
            message: "Payment processed successfully",
            processedAt: new Date().toISOString()
        };
    }
}

module.exports = PaymentAdapter;