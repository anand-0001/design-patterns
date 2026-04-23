const {
    EmailService,
    InventoryService,
    NotificationService,
    PaymentService
} = require('./service')
const OrderRepository = require('./repositories')
class OrderFacade {

    constructor(
        inventoryService,
        paymentService,
        emailService,
        notificationService,
        orderRepository
    ) {
        this.inventoryService = inventoryService;
        this.paymentService = paymentService;
        this.emailService = emailService;
        this.notificationService = notificationService;
        this.orderRepository = orderRepository;
    }

    async placeOrder(orderData) {
        console.log("\n🎬 OrderFacade: Starting order placement...\n");

        // All complex steps hidden behind one method
        await this.inventoryService.checkStock(orderData.items);

        const paymentResult = await this.paymentService.processPayment(orderData);
        if (!paymentResult.success) {
            throw new Error("Payment failed");
        }

        await this.inventoryService.reduceStock(orderData.items);

        const savedOrder = await this.orderRepository.saveOrder(orderData);

        await this.emailService.sendOrderConfirmation(savedOrder);
        await this.notificationService.sendOrderPlacedNotification(
            savedOrder.customerId, 
            savedOrder.id
        );

        console.log(`✅ OrderFacade: Order #${savedOrder.id} placed successfully!\n`);

        return savedOrder;
    }
}

module.exports = new OrderFacade(
    InventoryService,
    PaymentService,
    EmailService,
    NotificationService,
    OrderRepository
);