// OrderBuilder.js
class OrderBuilder {
    constructor(customerId) {
        this.customerId = customerId;
        this.items = [];
        this.shippingAddress = null;
        this.paymentMethod = "COD";
        this.discountCode = null;
        this.notes = "";
    }

    addItem(productId, quantity, price) {
        this.items.push({ productId, quantity, price });
        return this;
    }

    setShippingAddress(address) {
        this.shippingAddress = address;
        return this;
    }

    setPaymentMethod(method) {
        this.paymentMethod = method;
        return this;
    }

    applyDiscount(code) {
        this.discountCode = code;
        return this;
    }

    addNote(note) {
        this.notes = note;
        return this;
    }

    build() {
        const totalAmount = this.items.reduce((sum, item) => 
            sum + (item.price * item.quantity), 0);

        return {
            customerId: this.customerId,
            items: this.items,
            shippingAddress: this.shippingAddress,
            paymentMethod: this.paymentMethod,
            discountCode: this.discountCode,
            notes: this.notes,
            totalAmount: totalAmount,
            orderDate: new Date()
        };
    }
}

module.exports = OrderBuilder;