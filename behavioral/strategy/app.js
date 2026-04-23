const CheckoutContext = require('./checkoutContext');
const Strategies = require('./strategies');

async function main() {

    const checkout = new CheckoutContext();
    const order = { id: "ORD_123", totalAmount: 2499 };

    checkout.setStrategy(new Strategies.UPIPaymentStrategy());
    const result1 = await checkout.executePayment(order.totalAmount, order);
    console.log("UPI Result:", result1);

    checkout.setStrategy(new Strategies.CardPaymentStrategy());
    const result2 = await checkout.executePayment(order.totalAmount, order);
    console.log("Card Result:", result2);

  }
  
  main().catch(console.error);