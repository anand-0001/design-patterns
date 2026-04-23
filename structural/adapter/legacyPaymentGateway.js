// legacyPaymentGateway.js
// This is old legacy code. We cannot modify it.

class LegacyPaymentGateway {

    constructor() {
        console.log("🔴 LegacyPaymentGateway: Instance created");
    }

    // Old method with different parameters and return format
    makePayment(amount, cardNumber, cvv, expiry) {
        console.log("\n--- Legacy Payment Gateway Processing ---");
        console.log(`Amount: ₹${amount}`);
        console.log(`Card Number: **** **** **** ${cardNumber.slice(-4)}`);
        console.log(`CVV: ${cvv}`);
        console.log(`Expiry: ${expiry}`);

        // Simulate processing
        const transactionId = "LEGACY_TX_" + Date.now();

        console.log(`✅ Payment Successful via Legacy Gateway`);
        console.log(`Transaction ID: ${transactionId}`);

        // Old return format
        return {
            success: true,
            txId: transactionId,
            status: "COMPLETED",
            gateway: "LEGACY",
            rawResponse: "Payment processed successfully"
        };
    }
}

module.exports = LegacyPaymentGateway;