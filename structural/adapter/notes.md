Adapter Pattern – Full Explanation

Definition
The Adapter Pattern (also known as Wrapper) is a Structural Design Pattern that allows objects with incompatible interfaces to work together.

It acts as a bridge between two incompatible classes by converting the interface of one class into an interface that the client expects.

Real-life Analogy:
A USB-C phone charger (new interface) cannot directly plug into an old USB-A laptop port. You need a USB-C to USB-A adapter to make them work together.

When to Use Adapter Pattern
Use Adapter when:

You want to use an existing class, but its interface doesn’t match what your code needs.
You need to integrate third-party libraries or legacy code.
You want to make two systems work together without modifying their original code.
You are migrating from an old system to a new one gradually.

Common Use Cases in Node.js:

Integrating old payment gateways with new checkout system
Converting XML data to JSON format
Making different logging libraries consistent
Adapting old database drivers to new repository pattern
Integrating external APIs that have different response formats



Key Benefits of Adapter Pattern

You don’t need to modify existing (legacy) code
Your new code remains clean and uses a consistent interface
Easy to switch between different implementations
Promotes loose coupling


Types of Adapter

Class Adapter (using inheritance) — Less common in JS
Object Adapter (using composition) — Most common in JavaScript 