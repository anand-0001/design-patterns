SINGLETON PATTERN – One Page Cheat Sheet

Definition
Singleton is a Creational Design Pattern that ensures a class has only one instance and provides a global point of access to it.

Core Idea:
"One object to rule them all" — Only one instance exists throughout the entire application lifetime.

When to Use Singleton
Use when you need exactly one shared resource:

Logger
Configuration Manager
Redis / Database Client
Third-party API Client (Stripe, Razorpay, OpenAI, etc.)
Event Bus / PubSub
Cache Manager
Thread Pool

NOT to use for: User, Car, Order, Product, Notification (these need multiple instances).

Key Takeaways

Use Singleton for infrastructure classes (Logger, Config, Redis, DB Client).
Avoid Singleton for business entities (Car, User, Order).
In Node.js, Module export is the simplest and most popular way.
Having many methods is OK as long as they serve one responsibility.lo