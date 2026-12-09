# HLD


## Concepts an Building Blocks

- Scaling : Vertical vs Horizontal
- LB and Reverse proxy
- CDN (static files)
- Caching
- IP Addresses
- TCP/IP + UDP = Layer 4
- Http vs Websockets
- DNS
- http : TCP (too low level)
- https : Application Layer
- Application Layer Protocols
- Client - Server (head+body)
- API Paradiagm
- REST vs GraphQL
- gRPC - RPC framework
- Protocols buffer vs json
- web-sockets are bidirectional
- RDS DB and SQL (BTress and SQL)
  - ACID
- NoSQL for key-value, doc-stores, graph-DB
- Sharding
- Replication (Lead -> Follow)
- CAP Theorem (PAC and ELC)
- Message Queues

## FAQs - HLD

Top 20 High-Level Design (HLD) Problems.  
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

## Refs

<YouTubeEmbed video-id="PTJOECahJTc" /><br/>

LLD or HLD?
<YouTubeEmbed video-id="pyxsGki1epE" /><br/>

LLD or HLD?
<YouTubeEmbed video-id="_K-eupuDVEc" /><br/>

<YouTubeEmbed video-id="a5rABvMQ53U" /><br/>

<YouTubeEmbed video-id="Ru54dxzCyD0" /><br/>
<YouTubeEmbed video-id="FkLAEAcQXcc" /><br/>

::: details Ace system design
![Ace system design](https://miro.medium.com/v2/resize:fit:1400/1*T9CFIuoIO24UcNRGRpi7dQ.png)
:::

## HLD (Concepts)

<YouTubeEmbed video-id="soTfFFIQQ8U" /><br/>

<YouTubeEmbed video-id="E60Fs-DQQOg" /><br/>

<YouTubeEmbed video-id="umdwWa2PP2I" /><br/>

<YouTubeEmbed video-id="SE2KF-vxvS0" /><br/>

<YouTubeEmbed video-id="s9Qh9fWeOAk" /><br/>

<YouTubeEmbed video-id="4RJ_GtoHhrs" /><br/>

<YouTubeEmbed video-id="21Q3yxco4B8" /><br/>

## System Design

::: details System design Course
<YouTubeEmbed video-id="F2FmTdLtb_4" /><br/>
<YouTubeEmbed video-id="m8Icp_Cid5o" /><br/>
<YouTubeEmbed video-id="soTfFFIQQ8U" /><br/>
<YouTubeEmbed video-id="C842vFY5kRo" /><br/>
<YouTubeEmbed video-id="SE2KF-vxvS0" /><br/>
<YouTubeEmbed video-id="Vnm-ycSfJx4" /><br/>
<YouTubeEmbed video-id="TnoW2ZrzUWI" /><br/>
<YouTubeEmbed video-id="iUU4O1sWtJA" /><br/>
<YouTubeEmbed video-id="fhdPyoO6aXI" /><br/>
<YouTubeEmbed video-id="DU8o-OTeoCc" /><br/>
:::

::: details One to Million Users
![one-to-million](https://bytebytego.com/images/courses/system-design-interview/scale-from-zero-to-millions-of-users/figure-1-11-VI5Z74Q2.png)
:::

::: details Building Blocks
![Building Blocks](https://miro.medium.com/v2/resize:fit:1400/0*V-3JqfRDm9HSp_gG.png)
:::

::: details Design trade Offs
![system design trade-offs](https://substackcdn.com/image/fetch/$s_!HWMz!,w_1456,c_limit,f_webp,q_auto:good,fl_lossy/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0c3e3af8-5a12-4036-8a93-ef17c5461d8b_800x998.gif)
:::

::: details How Load Balancers Work?
![how-load-balancers-work](https://substackcdn.com/image/fetch/$s_!vk6o!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F03be3e59-2cf7-4276-bb2e-29125424dfc8_2360x2920.png)
:::

![Life of Redis Query](https://substackcdn.com/image/fetch/$s_!fGFd!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9ffab5bc-5857-4544-8e25-2dbf795e6f85_3000x3900.png)

![Concepts](https://designgurus.substack.com/p/acid-vs-base-the-system-design-interview)

![](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjgNpA7dKlB5PFzVQ2BRBM0gAVLwCsuorr9WrsfGzPWA&s=10)

::: details System Design {open}
<YouTubeEmbed video-id="SE2KF-vxvS0" /><br/>

<YouTubeEmbed video-id="oYxTTirKY8M" /><br/>
:::

::: details Distributed Systems {open}
<YouTubeEmbed video-id="DOFflggE_0Q" /><br/>
:::

::: details API {open}
<YouTubeEmbed video-id="UXA8MJUWUqU" /><br/>

<YouTubeEmbed video-id="GcVtElYa17s" /><br/>

<YouTubeEmbed video-id="9JPnN1Z_iSY" /><br/>

<YouTubeEmbed video-id="zvWKqUiovAM" /><br/>
:::

::: details Networking {open}
<YouTubeEmbed video-id="bdeV_TjNfFA" /><br/>

<YouTubeEmbed video-id="4I2AZ1by_sY" /><br/>

<YouTubeEmbed video-id="Q7IxCEvXGvc" /><br/>

<YouTubeEmbed video-id="5SeEvvnYgCo" /><br/>
:::

::: details Linux {open}
<YouTubeEmbed video-id="qvjRcZcW8CY" /><br/>

<YouTubeEmbed video-id="V7Zcii8Syws" /><br/>
:::

::: details Draw io {open}
<YouTubeEmbed video-id="yrghOH_1MuM" /><br/>
:::


# System Design

This is the HLD part in interviews, Here is a [week-by-week plan](plan) spread over 6-week and 12-week for prep.

::: details references {open}
- [System Design in a Hurry](https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction){target="_blank"}
- algomaster : [SD Interview](https://algomaster.io/learn/system-design-interviews/introduction){target="_blank"} and [SD Fundamental](https://algomaster.io/learn/system-design/course-introduction)
- [bytebytego](https://bytebytego.com/courses/system-design-interview/scale-from-zero-to-millions-of-users){target="_blank"}
- [HLD mastery](https://hldmastery.com/){target="_blank"}
- [tech interview handbook](https://www.techinterviewhandbook.org/){target="_blank"}
- Design Gurus : [learn](https://www.designgurus.io/learn-system-design){target="_blank"} and [SD Interview Roadmap](https://www.designgurus.io/path/system-design-interview-playbook){target="_blank"}
:::

<YouTubeEmbed video-id="FxAom29OEKE" />

<YouTubeEmbed video-id="SE2KF-vxvS0" />

::: details what is grokking system design?
Grokking System Design is a popular pattern-based methodology and course framework used by software engineers to prepare for technical architecture interviews.  
Instead of memorizing answers to random questions, it teaches reusable building blocks like caching, sharding, and load balancing.
:::

## Phase 1 — Foundations (Start Here)
*Build the mental model before diving into specifics.*

### 1. Software Architecture Foundations 🔥
- What is Software Architecture?
- Architecture vs. Design
- Key Quality Attributes — Scalability, Reliability, Availability, Maintainability
- Domain-Driven Design (DDD)
- Architectural Decision Records (ADRs)

### 2. Monolithic Architecture 🔥
- What is a Monolith?
- Types of Monoliths (Single-tier, Modular, Layered)
- Advantages and Limitations
- When to Choose a Monolith
- Migrating from Monolith to Microservices
- The Strangler Fig Pattern

## Phase 2 — Core System Design Concepts (Interview Essentials)
*The most frequently tested topics in system design interviews.*

### 3. Scalability & Performance 🔥
- Horizontal vs. Vertical Scaling
- Load Balancing (Round Robin, Consistent Hashing)
- Caching Strategies (Write-through, Write-back, Cache-aside)
- Content Delivery Networks (CDNs)
- Rate Limiting & Throttling
- Idempotency

### 4. Database Design 🔥
- SQL vs. NoSQL Trade-offs
- Indexing & Query Optimisation
- Data Normalisation & Denormalisation
- Replication & Partitioning (Sharding)
- Data Consistency & Transactions (ACID vs. BASE)

### 5. API Design 🔥
- REST vs. gRPC vs. GraphQL
- API Gateway Pattern
- Versioning & Backward Compatibility
- Asynchronous Processing & Background Jobs
- Webhooks & Polling

## Phase 3 — Distributed Systems (Deep Learning + Advanced Interviews)
*Essential for senior-level interviews and real-world large-scale systems.*

### 6. Distributed Systems Fundamentals 🔥
- What is a Distributed System?
- CAP Theorem
- PACELC Theorem
- Consistency Models (Strong, Eventual, Causal)
- Fault Tolerance & Failover
- Consensus Algorithms (Raft, Paxos)

### 7. Distributed Infrastructure
- Distributed Caching (Redis, Memcached)
- Message Queues & Event Streaming (Kafka, RabbitMQ)
- Distributed Transactions & the Saga Pattern
- Service Discovery & Health Checks

## Phase 4 — Architecture Patterns (Design Vocabulary)
*Learn the patterns interviewers expect you to reference fluently.*

### 8. Structural Patterns 🔥
- Layered (N-Tier) Architecture
- Hexagonal Architecture (Ports & Adapters)
- Clean Architecture
- Microservices Architecture
- Service-Oriented Architecture (SOA)
- Serverless Architecture
- Backends for Frontends (BFF)

### 9. Behavioural & Resilience Patterns 🔥
- Event-Driven Architecture
- CQRS (Command Query Responsibility Segregation)
- Event Sourcing
- Circuit Breaker Pattern
- Sidecar & Service Mesh
- Strangler Fig Pattern

## Phase 5 — Architecture Anti-Patterns (What NOT to Do)
*Knowing anti-patterns signals maturity — interviewers love this.*

### 10. Common Anti-Patterns 🔥
- Big Ball of Mud
- God Object / God Service
- Distributed Monolith
- Chatty I/O
- Tight Coupling & Low Cohesion
- Premature Optimisation
- Shared Database Anti-Pattern
- Over-Engineering (Overly Generic Solutions)

## Phase 6 — Cryptography & Security (Supporting Skill)
*Not always tested directly, but expected in API-heavy and enterprise system design.*

### 11. Cryptography & Security in System Design
- Why Security is a Non-Functional Requirement
- Encryption — At Rest vs. In Transit
- Hashing & Data Integrity (SHA, bcrypt)
- TLS / HTTPS
- Authentication & Authorisation (JWT, OAuth 2.0, API Keys)
- Zero-Trust Architecture
- Secrets Management
- Common Vulnerabilities (OWASP Top 10 relevance)

## Phase 7 — Interview Practice & Real-World Application
*Apply everything — the most important phase for interview readiness.*

### 12. Interview Framework 🔥
- How to Approach a System Design Problem (Step-by-step)
- Clarifying Requirements (Functional vs. Non-Functional)
- Estimating Scale (Back-of-the-envelope calculations)
- Drawing & Communicating Architecture Diagrams
- Common Interview Mistakes to Avoid

### 13. Case Studies 🔥
- URL Shortener
- Notification Service
- API Rate Limiter
- Chat / Messaging System
- Video Streaming Service
- Vonage-Relevant: Designing a Voice API System
- Vonage-Relevant: Designing a Branded Calling Integration

## 14. Recommended Resources
14.1 Books
- *Designing Data-Intensive Applications* — Martin Kleppmann
- *Clean Architecture* — Robert C. Martin
- *Building Microservices* — Sam Newman

14.2 Online Resources
- [system-design-primer (GitHub)](https://github.com/donnemartin/system-design-primer)
- ByteByteGo
- web.dev, MDN Advanced Guides
- Vonage API Documentation & SDKs

14.3 Practice Tools
- Excalidraw / Whimsical (for whiteboarding)
- LeetCode System Design section
- ByteByteGo

::: details Images {open}

![](https://media.licdn.com/dms/image/v2/D5622AQFMaTWR4IZXmA/feedshare-image-high-res/B56ZgGq3mJG0Fs-/0/1752458697288?e=2147483647&v=beta&t=xmEfw-jhVt0kbUhQH5PgLY6ZGTYJsIpPNxzHThRJkkA)

![](https://media.licdn.com/dms/image/v2/D4E22AQHvqWSvaQR3hQ/feedshare-image-high-res/feedshare-image-high-res/0/1695138310540?e=2147483647&v=beta&t=65Rg3VfVLNYX1juJARSdeJyOLSqIOpk2gAAI70s7JHM)

:::

::: details :arrow_right: I ACED my Technical Interviews knowing these System Design Basics
[![IMAGE ALT TEXT HERE](https://img.youtube.com/vi/FxAom29OEKE/0.jpg)](https://www.youtube.com/watch?v=FxAom29OEKE)
:::
