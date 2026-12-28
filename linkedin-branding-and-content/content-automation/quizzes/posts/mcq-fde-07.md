---
date: 2027-01-24
slot: 02:00
format: mcq
status: scheduled
questionId: fde-07
---

Previous quiz answer — System Design
Which pattern closes this database-to-event consistency gap?

B. Write an outbox entry in the same database transaction and relay it asynchronously

Why: The transactional outbox commits the business state and an event record atomically in one database. A relay publishes committed outbox records and retries failures. Relays may emit duplicates, so consumers still need idempotent processing.

Practical takeaway: Test crashes before commit, after commit and after publish but before marking the outbox record sent.

Today's FDE scenario quiz

A customer asks for a single model-accuracy score to approve a document assistant. The dataset mixes simple lookups, ambiguous requests and cases requiring refusal.

What evaluation plan best supports a rollout decision?

A. Evaluate only the easiest ten examples
B. Use one aggregate score with no error review
C. Build a representative task set, segment failure types and agree acceptance criteria with operators
D. Choose the model with the longest context window

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
