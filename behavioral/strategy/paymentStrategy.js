// strategies/PaymentStrategy.js
class PaymentStrategy {
    async pay(amount, order) {
        throw new Error("pay() method must be implemented");
    }
}

module.exports = PaymentStrategy;