---
date: 2027-01-03
slot: 02:00
format: mcq
status: scheduled
questionId: fde-01
---

Previous quiz answer — System Design
A client retries a payment request after a timeout. How can the API prevent the same operation from creating two charges?

C. Use an idempotency key with an atomic uniqueness check and a stored result

Why: The server must atomically associate a scoped idempotency key with the operation and its result. Repeated requests with the same key return the existing outcome; downstream payment processing must also honor the idempotency boundary.

Practical takeaway: State the failure mode and guarantee first, then measure whether the chosen mechanism provides it.

Today's FDE scenario quiz

A support director asks you to ship an AI assistant in two weeks. Agents say the slowest step is finding the correct customer entitlement, but leadership assumes drafting replies is the bottleneck.

A customer asks for an AI assistant to reduce support workload. What should an FDE do first?

A. Observe the existing workflow and establish a measurable baseline
B. Choose the largest model available
C. Promise a percentage saving before discovery
D. Build a general chatbot immediately

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
