Factory Pattern – Full Explanation

Definition
The Factory Pattern is a Creational Design Pattern that provides an interface for creating objects in a super class, but allows subclasses to alter the type of objects that will be created.

In simple words:
It lets you create objects without specifying the exact class of the object that will be created. The Factory decides which class to instantiate based on input.

Core Idea:
Instead of using new SomeClass() directly everywhere, you ask a Factory to create the object for you.

When to Use Factory Pattern (Use Cases)
Use Factory when:

You need to create objects based on different conditions or types.
The exact class to instantiate should be decided at runtime.
You want to hide the creation logic from the client code.
You want to make your code easier to extend (add new types without changing existing code).

Real-world Use Cases:

Creating different types of Notifications (Email, SMS, Push)
Creating different Payment Processors (UPI, Credit Card, PayPal)
Creating different Database Connections or Repositories
Creating different User Roles (AdminUser, RegularUser, GuestUser)
Creating different Document Types (PDF, Word, Excel)
Creating different Shapes in graphics applications

Key Benefits of Factory Pattern

Loose Coupling: Client code doesn't need to know concrete classes.
Easy to Extend: Adding a new notification type (e.g., WhatsApp) only requires changing the factory.
Centralized Creation Logic: All object creation logic is in one place.
Better Maintainability: No new scattered everywhere in the code.