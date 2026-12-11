# Distributed Systems

- [Fallacies of distributed computing](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing)

Workflow in microservices that might need transactionality.  

Primal Forces

- Consistency : Atomic vs Eventual
- Communication : Sync vs Async
- Coordination - Orchestration or Choreography

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    communication["`**Communication**<br>SYNC vs ASYNC`"]
    consistency["`**Consistency**<br>Atomic vs Eventual<br>(Transactional Boundary)`"]
    coordination["`**Coordination**<br>Orchestration vs Choreography`"]
    consistency --> communication --> coordination
```

## Example Problem - Sysops Squad

::: details Example : Product plus service plan, Service has tickets created. {open}

- customer submits a ticket to `ticket-management-service`.  
- Experts driving with sysops system on mobile -> constraints are relevant skills, location, and availability
basically famous travelling salesperson problem.  
- Notify expert -> accepted by them -> notify user of assigned expert -> experts travels and start work -> marks complete -> experts status update -> customer survey
:::

```
Transactional Sagas
workflow: Expert marks ticket -> complete ticket -> update expert status -> send survey
- Communication - Sync vs Async
- Coordination - Orchestration or Choreography
- Transactional Boundary - Atomic vs Eventual Consistency
```

## ACID vs BASE Transactions

ACID for Relational Databases

![roadmap](https://substackcdn.com/image/fetch/$s_!_lnH!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F74bc1a03-0583-470b-b01e-f314608004ac_1988x1316.gif)

- [ACID vs BASE article](https://designgurus.substack.com/p/acid-vs-base-the-system-design-interview)

![ACID vs BASE bytebytego](https://substackcdn.com/image/fetch/$s_!x_AK!,w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F732e86b8-f57e-4e0a-941f-5c6e15c2a53d_1591x1600.png)

### ACID Properties

ACID for Relational Databases
- Atomicity
- Consistency - Rules for Data Consistent example - foreign keys
- Isolation
- Durability

Monolithic Services had ACID provided by Relational Databases, but distributed systems we no longer have single DB.

- Order, Payment, Inventory db table owned by different microservices on different DB servers
- Isolation : As soon as one service finish, taht data is visible irrespective of other service finished or not.
- Durability : At service level, not at workflow level.

We can't have proper ACID in distributed systems but only certain bits.

![](https://substackcdn.com/image/fetch/$s_!nWmn!,w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa3a30848-227d-44d0-a074-397e15ab0daf_2816x1536.png)

### BASE

![](https://substackcdn.com/image/fetch/$s_!fe0T!,w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe030f46b-d6ef-49ff-a8f8-999a02f331e9_2816x1536.png)

### Comparision

![](https://phoenixnap.com/kb/wp-content/uploads/2025/03/transaction-replication-synchronous-vs-asynchronous.png)

![](https://media.licdn.com/dms/image/v2/D5622AQGtYvtJWuvNBg/feedshare-shrink_800/B56Zf32vsJHQAo-/0/1752210031848?e=1791417600&v=beta&t=kqs99xRfJ6NGtKiCenGkdkqXWrSFHO8L7dn6IX-E61A)

## Atomicity in Distributed Systems

Individual Microservices being called by orchestrator
- Success : Service A, B and C all passes
- Failure 1 : Service A an B passes but C fails, we do a compensating update
- Failure 2 : Service A an B passes but C fails, we do a compensating update that itself fails

One option is that once we know we are in the error state, orchestrator resturn to user that we are in failed state and doing compensating updates soon.
The mandate is Microservices is Eventual consitency with out of sync for short period of time, this time duration is defined ny problem domain

Eventual Consistency in Prod in most systems is few milliseconds dependending on problem domain.

## Eventual Consistency Patterns

::: details {open}
![eventual](https://assets.bytebytego.com/diagrams/0100-eventual-consistency-patterns-you-must-know.png)
:::

## Distributed Transactions

::: tip Scenario
Independent services owning the spearate DB don't know about each other, and hence we don't have complete rollback possible as opposed to single DB commiting related transactions as `either ALL or NONE`.
:::

- Definition : A single logical operation spanning accross multiple independent services and DB, where all the steps need to succeed together or rollbacked.
- Solutions:
  - 2-Phase Commit
  - Saga Pattern

### 2-Phase Commit

::: info Strong Consistency
This gives `Strong Consistency`, same gaurantee as single DB.  
No window of inconsitency or partial consistency state.
:::

- Coordinator component : makes sure all participants in a transaction agree on the outcome before commiting the changes.
- PHASE 1 : Prepare Phase
  - Coordinator asks the parcipants to prepare
  - Participants process the request
  - Durably records the changes so that nothing is lost if it crashes 
  - locks the affected rows so no other transaction can modify them in the meantime
  - Responds to coordinator with yes or no
  - If any participant responds no, coordinator instructs all participants to abort and release their locks.
  - If all participants respond yes, move to phase 2.
- PHASE 2 : 
  - Coordinator sends commit message to all participants
  - Participants commit their transactions and release the locks

#### Issue with 2-phase commit
- Needs multiple machines to be healthy all at the same time.
- Example: Coordinator crashes after getting yes from all participants, but before sending a commit message.
  - all participants are stuck with locked rows and don't know what to do next (commit or abort)
  - locked rows now impact other transactions waiting on that row which are now blocked
- Single slow participant holds up the entire transaction.
- Participant can go offline before responding yes/no and coordinator is left waiting (timeout can solve it)

### Saga Patterns

::: info Eventual Consistency
This gives strong Consistency, same gaurantee as single DB.  
No window of inconsitency or partial consistency state.
:::

- Options
  - Choreography
  - Orchestration

<MyYoutubeComponent video-id="DOFflggE_0Q" title="Distributed Transactions Explained: 2 Phase Commit vs Saga Pattern"/><br/>
