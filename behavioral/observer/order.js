// subject/Order.js
class Order {
    constructor(id, amount) {
        this.id = id;
        this.amount = amount;
        this.status = "Pending";
        this.observers = [];        // List of observers
    }

    // Attach observer
    addObserver(observer) {
        this.observers.push(observer);
    }

    // Remove observer
    removeObserver(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }

    // Notify all observers
    notifyObservers() {
        console.log(`\n📢 Order #${this.id} status changed to: ${this.status}`);
        this.observers.forEach(observer => {
            observer.update(this);   // Call update on each observer
        });
    }

    setStatus(newStatus) {
        this.status = newStatus;
        this.notifyObservers();      // Notify everyone when status changes
    }
}

module.exports = Order;