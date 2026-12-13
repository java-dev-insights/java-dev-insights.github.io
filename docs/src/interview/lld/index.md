# LLD Interview

<YouTubeEmbed video-id="uq58YNrxV5E" /><br/>
<MyYoutubeComponent video-id="9UI4ikKP3Ws" title="LLD - Design Connect Four"/><br/>
<MyYoutubeComponent video-id="7y0KWxaUn-E" title="LLD - Design Rate Limiter"/><br/>

- OOP - Object-Oriented Programming
  - The 4 Pillars of OOP
- OOD - Object-Oriented Design
  - SOLID Principles : Structures class relationships to prevent rigid and fragile architectures.
  - Design Philosophies (KISS, DRY, YAGNI) : Keeps class designs clean, minimal, and free of redundant logic.
  - Delegation Principles : Promotes loose coupling by passing work to specialized objects.
  - GRASP Patterns : Mentally guides the architect on how to assign attributes and methods to specific classes.
  - Requirements & Quality Models (FURPS / FURPS+) : Defines the architectural requirements and quality metrics the design must meet.
- Both OOD and OOP rely on the same fundamental pillars of OOP.
- Design Patterns - Creational, Structural, Behavioral
- Example Questions
  - Elevator, Parking Lot
- Concurrency Control in LLD (ThreadLocks, ReadWriteLock, ThreadPool, ExecutorService, Producer-Consumer, Task Scheduler)

## LLD Topics to cover

- Class & Object
- OOPs - Encapsulation, Abstraction, Inheritance, Polymorphism
- Interface & Abstract Class
- Association/Aggregation/Composition
- Overloading & Overriding
- SOLID Principles
- Design Patterns
  - Strategy, Factory, Abstract Factory, Builder, Singleton
  - Adapter, Decorator, Observer, State, Command
  - Proxy, Chain of Responsibility, Composite, Facade
- LLD Design Questions
  - Parking Lot, Vending Machine, Elevator System
  - Movie Ticket Booking, Splitwise, Rate Limiter, LRU Cache
  - Notification System, Payment Gateway, Task Scheduler

## Top 15 Low-Level Design (LLD) Problems

For these, focus deeply on Java-specific implementations: thread safety, concurrency primitives (java.util.concurrent), generic interfaces, clean decoupling, and memory management.

1. Distributed Rate Limiter: Implement Token Bucket or Leaky Bucket using Redis/Java concurrency.
2. In-Memory Cache (LRU/LFU): Build with eviction policies, ensuring thread-safe access without global locks.
3. Custom Thread Pool Executors: Re-implement a lightweight version of Java’s ThreadPoolExecutor.
4. Pub-Sub Messaging Event Bus: Support concurrent producers, asynchronous consumer groups, and backpressure.
5. Splitwise / Expense Sharing Application: Structure complex financial balance models using clean SOLID interfaces.
6. Parking Lot System: Handle multiple vehicle types, spot allocation algorithms, and concurrent ticketing.
7. Movie Booking System (BookMyShow): Solve the concurrency challenge of preventing double-booking during high-traffic checkout.
8. Elevator Control System: Design scheduling algorithms optimized for traffic throughput across multiple elevators.
9. Snake and Ladder / Chess Game Engine: Focus on clean state machines and separation of game logic from presentation.
10. Distributed Cron Job Scheduler: Schedule and execute tasks dynamically across multiple worker threads.
11. E-Commerce Checkout & Inventory Allocator: Handle stock reservations, item expiration, and thread-safe lock-free inventory updates.
12. Vending Machine: Implement using the State Pattern to transition seamlessly between payment, product selection, and dispensing.
13. Logging Framework: Design an asynchronous logger like Log4j, supporting multiple appenders (Console, File) and custom formatting.
14. File Storage & Indexing System: Model a basic in-memory file structure (Directories, Files) with permissions.
15. Ride-Sharing Service (Uber/Lyft matching engine): Structure proximity-based matching algorithms handling real-time driver updates.
