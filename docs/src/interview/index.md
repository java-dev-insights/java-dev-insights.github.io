# Interview Landscape

- `Coding` : DSA (Data Structures and Algorithms) and Common Coding Question Patterns
- `Concurrency` : Mutex
- `FAQs` : Java, Spring, AWS
- **System Design** is the complete process of planning a software architecture,
  - `HLD (High Level Design)` : Building Blocks, tools, Patterns, Concepts (including Distributed Systems) and Common Questions (Rate Limiter, URL Shortner, Notification System)
  - `LLD (Low Level Design)` : OOP, OOD, SOLID, Design Patterns and Common Questions (Parking Lot, LRU Cache)
- `Behavioral` : STAR format story
  - Negative Balance : Impacts
  - MySQL upgrade (5.7 to 8)
- `Salary Negotiations`

::: details SDLC (Software Development Life Cycle)
![SDLC](https://miro.medium.com/v2/resize:fit:1400/format:webp/1*4esh7KOdS5FdE2qmwOmpKg.png)
:::

::: details Core Phases of SDLC
Most frameworks break the development process down into these standard stages:

- Planning / Requirements: Define project goals, scope, and stakeholder needs.
- Design: Create architectural blueprints, system specifications, and design documents.
- Implementation / Development: Write and integrate the actual source code.
- Testing: Run manual and automated checks to identify and fix bugs.
- Deployment: Release the software into a live production environment.
- Maintenance: Monitor system performance, apply updates, and resolve ongoing issues.
:::

::: details SDLC Models
Different teams choose different methodologies to manage these phases:

- Waterfall: A linear, sequential approach where each stage must finish before the next begins.
- Agile: An iterative, sprint-based approach that delivers work in rapid, flexible increments.
- DevOps / CI/CD: A collaborative model that tightly integrates development and operations with automated testing and deployment.
- Spiral / Iterative: Focuses heavily on risk assessment, prototyping, and gradual enhancement.
:::

## HLD vs LLD

::: details HLD vs LLD (video)
<MyYoutubeComponent video-id="Mk9y5GO3WxA" title="High-Level vs Low-Level Design (HLD vs LLD) | System Design Basics"/><br/>
:::

**System Design** is the complete process of planning a software architecture, and it is divided into two main parts: High-Level Design (HLD) and Low-Level Design (LLD).

- `HLD (High Level Design)` :
  - It is the *architecture* - how the whole system is broken into services, how they communicate, how data flows, and how it scales. It answers "how do the pieces fit together?"  
  - Concepts (including Distributed Systems) and Common Questions (Rate Limiter, URL Shortner, Notification System)
- `LLD (Low Level Design)` :
  - It is the *implementation blueprint*: classes, interfaces, methods, relationships, and design patterns inside one component. It answers "how is this one piece built?"  
  - OOP, OOD, SOLID, Design Patterns and Common Questions (Parking Lot, LRU Cache)

Think of building a housing complex. HLD is the site plan, where the towers, roads, water tanks, and power lines go. LLD is the detailed drawing of a single apartment, where each wall, socket, and pipe sits.

System design, software architecture, and distributed systems are often used interchangeably, but they represent distinct scales and focuses of engineering.  
At a high level, Software Architecture defines the blueprint and structural boundaries, System Design translates those blueprints into a workable, deployable plan, and Distributed Systems act as the underlying computing infrastructure that makes your system highly scalable.

### Mini-Example: Notification System

HLD view: a Notification Service behind a queue; producers publish events, workers consume and fan out to email, SMS, and push providers; a retry queue handles failures; a database stores delivery status.  

LLD view: a NotificationSender interface with EmailSender, SmsSender, PushSender implementations, a NotificationFactory to pick the right one, and an Observer pattern to update status listeners. Same system, two altitudes.

## Building Blocks

### HLD building blocks

When you design at the high level, you reason about:

- Load balancing to spread traffic across servers
- Caching (Redis, CDN) to cut latency and database load
- Databases: SQL vs NoSQL, sharding, replication, the CAP trade-offs
- Message queues (Kafka, RabbitMQ) for async, decoupled communication
- Non-functional requirements: throughput, availability targets, consistency model

### LLD Building Blocks

Zoom into one service and the questions flip to code quality:

- Classes and interfaces, and the relationships between them
- SOLID principles and design patterns (Strategy, Factory, Observer, Singleton)
- Encapsulation: what is public, what is hidden
- Extensibility: can you add a feature without rewriting existing code?
