---
date: 2027-01-16
slot: 02:00
format: mcq
status: scheduled
questionId: fde-05
---

Previous quiz answer — System Design
A user updates a profile and immediately reads it from a lagging replica. Which behavior can occur?

C. The read can return the previous value

Why: Asynchronous replication can expose stale reads. If the product needs read-your-writes behavior, route the relevant reads to a sufficiently current source or use a consistency mechanism that provides that guarantee.

Practical takeaway: State the failure mode and guarantee first, then measure whether the chosen mechanism provides it.

Today's FDE scenario quiz

Your pilot demo looks fast, and a sponsor wants to announce a 40% reduction in analyst effort. No one has counted the time spent reviewing wrong suggestions or fixing exceptions.

A team claims its pilot saves 40% of analyst time. What evidence is most useful for validating the claim?

A. A demo video alone
B. The model parameter count
C. The number of slides in the proposal
D. Comparable baseline and pilot measurements, including review and rework time

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
