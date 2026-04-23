const PaymentStrategy = require('./paymentStrategy');


class UPIPaymentStrategy extends PaymentStrategy {
    async pay(amount, order) {
        console.log(`💸 Processing UPI payment of ₹${amount} for order ${order.id}`);
        // Simulate UPI payment logic
        return {
            success: true,
            transactionId: "UPI_" + Date.now(),
            method: "UPI"
        };
    }
}


class CardPaymentStrategy extends PaymentStrategy {
    async pay(amount, order) {
        console.log(`💳 Processing Credit Card payment of ₹${amount}`);
        return {
            success: true,
            transactionId: "CARD_" + Date.now(),
            method: "Credit Card"
        };
    }
}


class WalletPaymentStrategy extends PaymentStrategy {
    async pay(amount, order) {
        console.log(`🏦 Processing Wallet payment of ₹${amount}`);
        return {
            success: true,
            transactionId: "WALLET_" + Date.now(),
            method: "Wallet"
        };
    }
}

module.exports={
    UPIPaymentStrategy,
    CardPaymentStrategy,
    WalletPaymentStrategy
}
