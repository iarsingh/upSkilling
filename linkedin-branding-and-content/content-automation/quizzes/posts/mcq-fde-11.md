---
date: 2027-02-09
slot: 02:00
format: mcq
status: scheduled
questionId: fde-11
---

Previous quiz answer — System Design
What is the best starting point for controlling total latency?

B. Propagate an end-to-end deadline and assign bounded downstream time and retry budgets

Why: Use the caller’s remaining time budget to bound downstream calls, queues and retries. Propagate cancellation where supported and define partial results or fallback behavior. Independent per-call timeouts do not guarantee an overall request deadline.

Practical takeaway: Measure the whole request path and ensure connection setup, queue waits and retries are included in the budget.

Today's FDE scenario quiz

A pilot meets its model-quality target but operators stop using it after a week. They say switching tools adds steps and nobody owns the failure queue.

What should you investigate first?

A. Only the model’s parameter count
B. Workflow friction, adoption signals and operational ownership with the users
C. A new dashboard color scheme
D. A larger training run without interviewing operators

Which option would you choose, and why? The answer will appear in the next quiz post.

#ForwardDeployedEngineer #AIEngineering #CustomerEngineering
