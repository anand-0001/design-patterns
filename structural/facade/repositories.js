class OrderRepository {
    async saveOrder(orderData) {
        console.log("💾 OrderRepository: Saving order to database...");
        const order = {
            id: "ORD_" + Date.now(),
            ...orderData,
            status: "CONFIRMED",
            createdAt: new Date()
        };
        console.log(`   Order saved with ID: ${order.id}`);
        return order;
    }
}

module.exports = new OrderRepository();