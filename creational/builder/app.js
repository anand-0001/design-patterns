const UserBuilder = require('./userBuilder');
const OrderBuilder = require('./orderBuilder');
//const mongoUserRepo = require('../repositories/userMongoRepo');
//const sqlOrderRepo = require('../repositories/orderSqlRepo');

const user = new UserBuilder("Anand", "anand@example.com")
    .setAge(28)
    .setRole("admin")
    .setPhone("9876543210")
    .setAddress("Dispur, Assam")
    .setPreferences({ theme: "dark", notifications: true })
    .build();

console.log(user);


async function createOrder(orderData) {
    // Step 1: Build the order using Builder
    const order = new OrderBuilder(orderData.customerId)
        .addItem("prod_1", 2, 1500)
        .addItem("prod_2", 1, 800)
        .setShippingAddress("Guwahati, Assam")
        .setPaymentMethod("UPI")
        .applyDiscount("SAVE10")
        .addNote("Deliver before 5 PM")
        .build();

    // Step 2: Save user-related info in MongoDB
    // await mongoUserRepo.updateUserLastOrder(order.customerId, order.orderDate);

    // Step 3: Save order in SQL Database
    // const savedOrder = await sqlOrderRepo.saveOrder(order);

    //return saveOrder;
    return order;
}

console.log(createOrder({customerId:123}))