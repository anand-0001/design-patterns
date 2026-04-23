class CheckoutContext {
    constructor() {
        this.strategy = null;
    }

    setStrategy(strategy) {
        this.strategy = strategy;
    }

    async executePayment(amount, order) {
        if (!this.strategy) {
            throw new Error("Payment strategy not set");
        }
        return await this.strategy.pay(amount, order);
    }
}

module.exports = CheckoutContext;