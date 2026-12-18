# Spring Framework Page

Spring is a java framework that makes programming Java quicker, easier, and safer for everybody. Spring’s focus on speed, simplicity, and productivity.

- [Spring Core](./core)
- [Spring data](./data)
- [Spring Security](./security)
- [Spring AI](./ai)
- [References](refs)

::: details How gradle puts things in the classpath for spring application?

compileClasspath and runtimeClasspath

| **Configuration**    | **compiletime**   | **runtime**       | **Typical Spring use**                                                               |
| -------------------- | ----------------- | ----------------- | ------------------------------------------------------------------------------------ |
| `implementation`     | Yes               | Yes               | Starters like `spring-boot-starter-web`                                              |
| `compileOnly`        | Yes               | No                | Annotation helpers such as Lombok                                                    |
| `runtimeOnly`        | No                | Yes               | JDBC drivers (e.g., PostgreSQL) needed only when running                             |
| `developmentOnly`    | No                | Yes               | `spring-boot-devtools` during local runs; excluded from `productionRuntimeClasspath` |
| `testImplementation` | Test compile only | Test runtime only | `spring-boot-starter-test`                                                           |

```sh
./gradlew dependencies --configuration runtimeClasspath
./gradlew dependencies --configuration compileClasspath
```

:::

<MyYoutubeComponent video-id="S3zLNSg8vb0" title="Amazon Ergo + Spring AI youtube 4k"/><br/>
<MyYoutubeComponent video-id="ABEEqNEGc7w" title="Spring Boot 4 Crash Course"/><br/>
<MyYoutubeComponent video-id="gh7i3FKmubk" title="RestTemplate Is Deprecated. Here's How to Upgrade Your App (Spring Boot 4.2)"/><br/>
<MyYoutubeComponent video-id="Qmq0z5vYQFc" title="Every App Should Have an MCP Server (How to in Spring AI)"/><br/>


## servlet vs reactive

- Servlet is a traditional, blocking I/O model where a thread handles each request, while reactive is a non-blocking, event-driven model that uses an event loop to handle many concurrent requests with fewer threads. 
- The reactive stack is more efficient for high-concurrency applications and I/O-bound tasks, whereas the servlet stack is simpler and still widely used for many applications, especially those with blocking dependencies.

## How @Transactional works

`@Transactional` declaratively manages transactions. When applied, Spring creates a proxy around the bean that handles transaction lifecycle (begin, commit, rollback).
 
How It Works
- Spring wraps the bean in a proxy
- Before method execution → begins/joins a transaction
- After successful execution → commits
- On exception → rolls back (based on rules)

```java
@Transactional(
    propogation = Propagation.SUPPORTS, 
    isolationa = Isolation.READ_COMMITTED,
    timeout = 30, // rolls back after 30 seconds
    readOnly = false,
    rollbackFor = {IOException.class, SQLException.class},
    rollbackForClassName = {"java.io.IOException"},
    noRollbackFor = IllegalArgumentException.class,
    transactionManager = "secondaryTransactionManager",
    label = {"autoreload", "payment"},
)
```

### propagation

Controls how transactions relate to each other.

| Value              | Behavior                                                            |
| ------------------ | ------------------------------------------------------------------- |
| REQUIRED (default) | Join existing tx or create new one                                  |
| SUPPORTS           | Join existing tx; run without tx if none exists                     |
| MANDATORY          | Must join existing tx; throws if none exists                        |
| REQUIRES_NEW       | Always create new tx; suspend existing one                          |
| NOT_SUPPORTED      | Always run without tx; suspend existing one                         |
| NEVER              | Must run without tx; throws if one exists                           |
| NESTED             | Run in nested tx (savepoint); falls back to REQUIRED if unsupported |

In your code: SUPPORTS means the autoreload processor joins a tx if one exists, but works fine without one — suitable for a background job.

### isolation
Controls visibility of data between concurrent transactions.

| Value             | Behavior                                           |
| ----------------- | -------------------------------------------------- |
| DEFAULT (default) | Use DB default                                     |
| READ_UNCOMMITTED  | Can read uncommitted changes (dirty reads allowed) |
| READ_COMMITTED    | Only reads committed changes                       |
| REPEATABLE_READ   | Same row reads return same data within tx          |
| SERIALIZABLE      | Full isolation; transactions execute serially      |

### timeout
- Max seconds before transaction is rolled back automatically.
- Default is `-1` (no timeout, uses DB/infra default).

### readOnly
- Hints to the provider that no writes will occur — enables optimizations.
- Default is `false`

### rollbackFor / rollbackForClassName
Specifies which exceptions trigger rollback (by default only RuntimeException and Error).

### noRollbackFor / noRollbackForClassName
Specifies exceptions that should NOT trigger rollback.

### transactionManager (alias: value)
Specifies which PlatformTransactionManager bean to use (useful in multi-datasource setups).

 
Built-in PlatformTransactionManager Implementations

| Transaction Manager          | Use Case                                           |
| ---------------------------- | -------------------------------------------------- |
| DataSourceTransactionManager | Plain JDBC / MyBatis                               |
| JpaTransactionManager        | JPA / Hibernate                                    |
| JtaTransactionManager        | Distributed/XA transactions (multiple datasources) |
| HibernateTransactionManager  | Native Hibernate (without JPA)                     |
| R2dbcTransactionManager      | Reactive R2DBC                                     |
| KafkaTransactionManager      | Kafka transactions                                 |
| MongoTransactionManager      | MongoDB transactions                               |

#### Default Transaction Manager
Spring Boot auto-configures the transaction manager based on what's on the classpath:
- JPA present → JpaTransactionManager (most common in Spring Boot)
- Only JDBC → DataSourceTransactionManager
- JTA present → JtaTransactionManager

In your project (Spring Boot + likely JPA), the default is JpaTransactionManager, auto-wired to the primary DataSource.
When @Transactional has no transactionManager attribute, Spring uses the primary/default one.

```java
@Configuration
public class TransactionConfig {
    @Bean
    @Primary
    public PlatformTransactionManager primaryTransactionManager(
            @Qualifier("primaryEntityManagerFactory") EntityManagerFactory emf) {
        return new JpaTransactionManager(emf);
    }
}
```

### label (Spring 5.3+)
Adds descriptive labels for monitoring/tracing purposes.

### Important Caveats
- Only works on public methods
- Self-invocation bypasses the proxy (calling this.method() internally won't apply @Transactional)
- Class-level annotation applies as default to all methods; method-level overrides it

<MyYoutubeComponent video-id="UVYkfc7t04E" title="Stream Source: Streaming in Java with Virtual Threads"/><br/>
<MyYoutubeComponent video-id="gh7i3FKmubk" title="
RestTemplate Is Deprecated. Here's How to Upgrade Your App (Spring Boot 4.2)"/><br/>
