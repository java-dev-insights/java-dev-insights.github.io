# HLD

::: details what is grokking system design?
Grokking System Design is a popular pattern-based methodology and course framework used by software engineers to prepare for technical architecture interviews.  
Instead of memorizing answers to random questions, it teaches reusable building blocks like caching, sharding, and load balancing.
:::

::: details How to Prepare and Answer HLD
<MyYoutubeComponent video-id="Ru54dxzCyD0" title="How to Prepare HLD" /><br/>
<MyYoutubeComponent video-id="FkLAEAcQXcc" title="How to Answer HLD" /><br/>
![Ace system design](https://miro.medium.com/v2/resize:fit:1400/1*T9CFIuoIO24UcNRGRpi7dQ.png)
:::

## Phase 1: Foundations

**Foundations and the interview framework** : *Build the mental model before diving into specifics.*

### Interview framework 🔥

- Step-by-step approach: requirements, scope, estimates, API, data model, components, bottlenecks, failure modes
- Clarifying Requirements (Functional vs. Non-Functional)
- Estimating Scale (Back-of-envelope calculations): requests per second, storage, bandwidth, common latency numbers
- Drawing and communicating architecture diagrams clearly
- Common interview mistakes to avoid

### Architecture foundations 🔥

- What is Software Architecture?
- Architecture vs. Design
- Quality attributes: scalability, reliability, availability, maintainability, plus latency and throughput
- Functional vs non-functional requirements, and why security is a non-functional requirement
- Domain-driven design: bounded contexts, aggregates, shared language, and how they set service boundaries
- Architectural decision records (ADRs): write one for your reference project

### Monolithic Architecture 🔥

- What is a Monolith?
- Types of Monoliths (Single-tier, Modular, Layered)
- Advantages and Limitations
- When to Choose a Monolith
- Migrating from Monolith to Microservices
- The Strangler Fig Pattern

### Networking essentials

- IP addresses and DNS: how a client finds a server
- The layered network model: TCP and UDP at layer 4, HTTP and HTTPS at the application layer, and the main application-layer protocols
- TCP/IP + UDP = Layer 4
  - http : TCP (too low level)
  - https : Application Layer
- Application Layer Protocols
- Client-server request and response: headers and body; HTTP/1.1 vs HTTP/2; HTTP vs WebSockets for two-way connections
- The TLS handshake and what HTTPS adds
- L4 vs L7 load balancers

::: details Exit Check

- design a URL shortener in 45 minutes with estimates, using the framework, and write a one-page ADR for one of its choices.
- Also explain from memory what happens between typing a URL and the page loading: DNS, TCP, TLS, HTTP, any load balancer or proxy, and the response.
:::

## Phase 2: Scalability, performance and data

### Scalability & Performance 🔥

- Horizontal vs. Vertical Scaling
- Load Balancing (Round Robin, Consistent Hashing)
- Load Balancing and Reverse Proxies: round robin, least connections, consistent hashing, health checks, sticky sessions, and how a reverse proxy differs from a load balancer
- Caching strategies: cache-aside, write-through, write-back, eviction, invalidation, cache stampede
- Content Delivery Networks (CDNs) and object storage
- Rate Limiting & Throttling: token bucket, sliding window
- Idempotency: idempotency keys

### Database Design 🔥

- SQL vs. NoSQL Trade-offs
- NoSQL families: key-value, document, wide-column and graph stores
- Indexing and query optimisation: B-tree vs LSM tree storage engines
- Data Normalisation & Denormalisation
- Replication: leader and follower, read replicas, replication lag
- Partitioning and sharding: shard keys, consistent hashing, hot partitions
- Data Consistency and transactions: ACID vs BASE
- Search basics: the inverted index
- RDS DB and SQL (BTress and SQL)

::: details Exit Check
Design a rate limiter and a news feed, naming the cache, shard-key and consistency choices.
:::

## Phase 3: APIs and asynchronous communication

### API Design 🔥

- REST vs gRPC vs GraphQL, and when each fits;
- API Paradiagm
- JSON vs Protocol Buffers as wire formats
- Pagination, filtering and error design
- API Gateway Pattern
- Versioning & Backward Compatibility
- Webhooks, polling, long polling, server-sent events and WebSockets

### Asynchronous processing and messaging

- Asynchronous Processing & Background Jobs
- Message Queues & Event Streaming: Kafka and RabbitMQ compared
- Back pressure, ordering, dead-letter queues, retries

::: details Exit Check
design a notification service that sends by email, SMS and push, with retries and per-user ordering.
:::

## Phase 4: Distributed systems

### Fundamentals 🔥

- What is a Distributed System?
- Fallacies of distributed computing
- CAP theorem and PACELC Theorem
- Consistency Models: strong, eventual, causal, read-your-writes; quorums (R + W > N)
- Fault Tolerance and Failover
- Consensus: Raft in detail, Paxos at idea level, leader election
- Time and ordering: clock skew, logical and vector clocks

### Distributed infrastructure

- Distributed caching: Redis and Memcached compared
- Distributed transactions: 2 Phase commit, the Saga Pattern, transactional outbox, change data capture
- Service Discovery & Health Checks
- Failure handling: timeouts, retries with backoff and jitter, circuit breaker, bulkhead
- Delivery semantics: at-most-once, at-least-once, exactly-once, deduplication
- Locks and leases, and why fencing tokens matter

::: details Exit Check
Explain how a money transfer stays correct across services when one step fails halfway.
:::

## Phase 5: Architecture patterns

### Structural patterns 🔥

- Layered (N-Tier) Architecture
- Hexagonal Architecture (Ports & Adapters)
- Clean Architecture
- Service-Oriented Architecture (SOA)
- Microservices Architecture, and how it differs from service-oriented architecture (SOA)
- Serverless Architecture
- Backends for Frontends (BFF)

### Behavioural & Resilience Patterns 🔥

- Event-Driven Architecture
- CQRS (Command Query Responsibility Segregation)
- Event Sourcing and replay
- Circuit Breaker Pattern, applied to a real service call
- Sidecar & Service Mesh
- Strangler Fig Pattern, revisited as a safe rollout strategy for your Java 8 upgrade story Running it in production
- Multi-tenancy and tenant-level sharding
- Observability: logs, metrics, traces, SLIs and SLOs, alerting
- Deployment: blue-green, canary, feature flags, autoscaling

::: details Exit Check
Design a webhook delivery system with retries, ordering, a circuit breaker and observability, and say which pattern you used where.
:::

## Phase 6: Architecture Anti-Patterns

### Common Anti-Patterns 🔥

- Big Ball of Mud
- God Object / God Service
- Distributed Monolith
- Chatty I/O and N+1 calls across services
- Tight Coupling & Low Cohesion
- Premature Optimisation
- Shared database between services Anti-Pattern
- Over-Engineering (Overly Generic Solutions)

### Failure-mode anti-patterns

- Premature microservices and the golden hammer
- Dual writes without an outbox, retry storms, unbounded queues, missing timeouts
- Single points of failure and hot keys
- Cache as the source of truth, and ignoring idempotency

::: details Exit Check
Review a design you did not write, list its top five risks, and give a fix for each.
:::

## Phase 7: Cryptography & Security

- Why Security is a Non-Functional Requirement, and how to raise it in a design
- Encryption — At Rest vs. In Transit; envelope encryption and key management
- Hashing & Data Integrity (SHA family, bcrypt or Argon2 for passwords)
- hashing vs encryption vs signing
- TLS and HTTPS; mutual TLS; certificate basics
- Authentication & Authorisation: JWT and its pitfalls, OAuth 2.0 flows (authorisation code with PKCE, client credentials), OpenID Connect, API keys
- Zero-Trust Architecture and least privilege
- Secrets Management
- Common Vulnerabilities (OWASP Top 10: injection, broken access control, CSRF, XSS, SSRF)
- Personal data and UK GDPR basics; audit logging; abuse prevention

::: details Exit Check
describe how you would secure an API used by third-party clients, end to end.
:::

## Phase 8: Case Studies 🔥

At 15 YOE, view these through an enterprise Java lens: scaling Spring Boot microservices, optimizing JVM throughput, choosing the right databases, and engineering for resilience.

### Core Infrastructure & Platforms

1. `API Gateway & Service Mesh`: Design a high-throughput gateway managing routing, rate-limiting, and TLS termination.
2. `Distributed ID Generator`: Build a global, chronological unique ID generator (e.g., Snowflake) ensuring zero collision.
3. `Notification Service`: Design a multi-channel system (SMS, Push, Email) with millions of daily requests, retries, and deduplication.
4. `Metrics and Monitoring System`: Architect an end-to-end telemetry pipeline (similar to Prometheus/Grafana) handling massive time-series ingestion.
5. `Distributed Caching Topology`: High-level architecture of a multi-tier cache infrastructure (local JVM heap cache + distributed Redis cluster).
6. `Webhook Delivery System`: Asynchronous queuing, exponential backoff retries, dead-letter queues (DLQs), HMAC payload signing for security, and handling slow/unresponsive downstream consumer endpoints without blocking workers.
7. `Search autocomplete (Typeahead)`: Trie (prefix tree) data structures, offline log aggregation vs. real-time updates, aggressive edge/browser caching, and query normalization.
8. `Distributed Job Scheduler (Cron / Temporal)`: Distributed locking/leader election (ensuring a job runs once), time-wheel or priority-queue polling, worker heartbeat monitoring, and fault tolerance when a worker node crashes mid-execution.

### Content & Social Media Ecosystems

1. `Video Streaming Platform (Netflix/YouTube)`: Focus on asset ingestion, chunking, transcoding pipelines, and CDN distribution.
2. `Social Media Feed (Twitter/Facebook timeline)`: Handle the fan-out strategy (push vs. pull models) for high-celebrity write and read paths.
3. `Chat & Instant Messaging Application (WhatsApp)`: Architect persistent WebSocket connections, message ordering, and offline delivery queues.
4. `Live Commenting/Streaming System`: Build a highly concurrent system supporting real-time interactive chats under extreme scale.
5. `Ad-Click Aggregator`: Process massive clickstreams in real time using streaming frameworks (Kafka Streams/Flink) for financial billing.

### E-Commerce, Mobility & Logistics

1. `Global E-Commerce Platform (Amazon)`: System layout handling search, inventory, shopping carts, and flash-sale checkout traffic.
2. `Ride-Hailing / Geospatial System (Uber)`: Architect dynamic spatial indexing (Geohashes/H3) for low-latency driver matching and location updates.
3. `Food Delivery Engine (DoorDash/Deliveroo)`: Manage the 3-sided marketplace data flows (Customer, Restaurant, Driver) and status state tracking.
4. `Ticket Booking Engine`: Handle sudden traffic spikes, distributed seat locks, and reliable payment callbacks.

### Productivity & Content Management

1. `URL Shortener (TinyURL)`: Optimize a high-read, low-write system using indexing, hashing, and aggressive edge caching.
2. `Web Crawler`: Scale URL discovery, politeness throttling, storage deduplication, and parsing queues.
3. `Collaborative Document Editor (Google Docs)`: Solve real-time conflicts using Operational Transformation (OT) or Conflict-free Replicated Data Types (CRDTs).
4. `Cloud File Storage (Dropbox/Google Drive)`: Address block-level file chunking, sync protocols, and bandwidth optimization.

### Financial Systems

1. `Digital Wallet / Payment Gateway (Stripe/PayPal)`: Focus heavily on idempotency, ledger transactions, double-entry accounting, and ACID compliance.
2. `Stock/Crypto Trading Exchange`: Design ultra-low latency order-matching books, market data broadcast feeds, and execution engines.

::: details Exit Check

- Six full mock interviews, each reviewed afterwards
- three mocks in a row where a reviewer says they would pass you.
:::

## Edge Cases

- cache : goes down? stampede?
- kafka/message queue : unavailable
- duplicate messages
- idempotency
- Primary DB goes down? add new column with zero down time?
- handle replication lag
- avoid hot partitions/shards
- one key/user becomes extremely hot - famous person posts / celebrity problem
- retries without duplicate writes
- maintain ordering in distributes systems
- partial failure across services
- migrate data while system is live
- handle millions of websocket connections
- what changes when traffic suddenly becomes 10x - Black friday sale scenario
