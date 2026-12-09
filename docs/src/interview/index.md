# Interview Landscape

- `Coding` : DSA (Data Structures and Algorithms) and Common Coding Question Patterns
- `Concurrency` : Mutex
- `FAQs` : Java, Spring, AWS
- **System Design** is the complete process of planning a software architecture, and it is divided into two main parts: High-Level Design (HLD) and Low-Level Design (LLD).
  - `HLD (High Level Design)` : 
    - It is the *architecture* - how the whole system is broken into services, how they communicate, how data flows, and how it scales. It answers "how do the pieces fit together?"  
    - Concepts (including Distributed Systems) and Common Questions (Rate Limiter, URL Shortner, Notification System)
  - `LLD` (Low Level Design) :
    - It is the *implementation blueprint*: classes, interfaces, methods, relationships, and design patterns inside one component. It answers "how is this one piece built?"  
    - OOP, OOD, SOLID, Design Patterns and Common Questions (Parking Lot, LRU Cache)
- `Behavioral` : STAR format story
  - Negative Balance : Impacts
  - MySQL upgrade (5.7 to 8)
- `Salary Negotiations`
  
Think of building a housing complex. HLD is the site plan, where the towers, roads, water tanks, and power lines go. LLD is the detailed drawing of a single apartment, where each wall, socket, and pipe sits.

System design, software architecture, and distributed systems are often used interchangeably, but they represent distinct scales and focuses of engineering.  
At a high level, Software Architecture defines the blueprint and structural boundaries, System Design translates those blueprints into a workable, deployable plan, and Distributed Systems act as the underlying computing infrastructure that makes your system highly scalable.

## HLD Building Blocks

When you design at the high level, you reason about:
- Load balancing to spread traffic across servers
- Caching (Redis, CDN) to cut latency and database load
- Databases: SQL vs NoSQL, sharding, replication, the CAP trade-offs
- Message queues (Kafka, RabbitMQ) for async, decoupled communication
- Non-functional requirements: throughput, availability targets, consistency model

## LLD Building Blocks

Zoom into one service and the questions flip to code quality:

- Classes and interfaces, and the relationships between them
- SOLID principles and design patterns (Strategy, Factory, Observer, Singleton)
- Encapsulation: what is public, what is hidden
- Extensibility: can you add a feature without rewriting existing code?

## Mini-Example: Notification System

HLD view: a Notification Service behind a queue; producers publish events, workers consume and fan out to email, SMS, and push providers; a retry queue handles failures; a database stores delivery status.  

LLD view: a NotificationSender interface with EmailSender, SmsSender, PushSender implementations, a NotificationFactory to pick the right one, and an Observer pattern to update status listeners. Same system, two altitudes.

## Top 20 High-Level Design (HLD) Problems

At 15 YOE, view these through an enterprise Java lens: scaling Spring Boot microservices, optimizing JVM throughput, choosing the right databases, and engineering for resilience.

### Core Infrastructure & Platforms

1. API Gateway & Service Mesh: Design a high-throughput gateway managing routing, rate-limiting, and TLS termination.
2. Distributed ID Generator: Build a global, chronological unique ID generator (e.g., Snowflake) ensuring zero collision.
3. Notification Service: Design a multi-channel system (SMS, Push, Email) with millions of daily requests, retries, and deduplication.
4. Metrics and Monitoring System: Architect an end-to-end telemetry pipeline (similar to Prometheus/Grafana) handling massive time-series ingestion.
5. Distributed Caching Topology: High-level architecture of a multi-tier cache infrastructure (local JVM heap cache + distributed Redis cluster).

### Content & Social Media Ecosystems

6. Video Streaming Platform (Netflix/YouTube): Focus on asset ingestion, chunking, transcoding pipelines, and CDN distribution.
7. Social Media Feed (Twitter/Facebook timeline): Handle the fan-out strategy (push vs. pull models) for high-celebrity write and read paths.
8. Chat & Instant Messaging Application (WhatsApp): Architect persistent WebSocket connections, message ordering, and offline delivery queues.
9. Live Commenting/Streaming System: Build a highly concurrent system supporting real-time interactive chats under extreme scale.

### E-Commerce, Mobility & Logistics

10. Global E-Commerce Platform (Amazon): System layout handling search, inventory, shopping carts, and flash-sale checkout traffic.
11. Ride-Hailing / Geospatial System (Uber): Architect dynamic spatial indexing (Geohashes/H3) for low-latency driver matching and location updates.
12. Food Delivery Engine (DoorDash/Deliveroo): Manage the 3-sided marketplace data flows (Customer, Restaurant, Driver) and status state tracking.
13. Ticket Booking Engine: Handle sudden traffic spikes, distributed seat locks, and reliable payment callbacks.

### Productivity & Content Management

14. Collaborative Document Editor (Google Docs): Solve real-time conflicts using Operational Transformation (OT) or Conflict-free Replicated Data Types (CRDTs).
15. Cloud File Storage (Dropbox/Google Drive): Address block-level file chunking, sync protocols, and bandwidth optimization.
16. Web Crawler: Scale URL discovery, politeness throttling, storage deduplication, and parsing queues.
17. URL Shortener (TinyURL): Optimize a high-read, low-write system using indexing, hashing, and aggressive edge caching.

### Financial Systems

18. Digital Wallet / Payment Gateway (Stripe/PayPal): Focus heavily on idempotency, ledger transactions, double-entry accounting, and ACID compliance.
19. Stock/Crypto Trading Exchange: Design ultra-low latency order-matching books, market data broadcast feeds, and execution engines.
20. Ad-Click Aggregator: Process massive clickstreams in real time using streaming frameworks (Kafka Streams/Flink) for financial billing.
