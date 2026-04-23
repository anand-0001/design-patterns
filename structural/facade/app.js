// app.js
const orderFacade = require('./order');

async function main() {
    const orderData = {
        customerId: "user_789",
        customerEmail: "anand@example.com",
        items: [
            { name: "Laptop", quantity: 1, price: 65000 },
            { name: "Mouse", quantity: 2, price: 800 }
        ],
        totalAmount: 66600,
        shippingAddress: "Dispur, Assam",
        paymentMethod: "UPI"
    };

    try {
        const result = await orderFacade.placeOrder(orderData);
        console.log("Final Result:", result);
    } catch (error) {
        console.error("Checkout failed:", error.message);
    }
}

main();