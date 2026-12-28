---
date: 2027-02-01
slot: 02:00
format: mcq
status: scheduled
questionId: fde-09
---

Previous quiz answer — System Design
Which policy better protects tenant fairness?

B. Use per-tenant budgets together with an overall service capacity limit

Why: Per-tenant limits isolate consumption while a global limit protects total capacity. Choose an algorithm and burst allowance based on product requirements, and define how distributed enforcement behaves during failures.

Practical takeaway: Use a trusted tenant identity for the key and monitor throttling by tenant so one shared client identifier does not collapse isolation.

Today's FDE scenario quiz

An assistant can look up support tickets for multiple business units. A user asks it to summarize a ticket from a unit they cannot access in the source system.

What should the implementation do?

A. Retrieve every ticket and ask the model to hide restricted details
B. Enforce source-equivalent authorization before retrieval and tool execution
C. Permit the request if the wording sounds urgent
D. Cache all ticket text in one public index

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
