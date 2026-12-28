---
date: 2029-04-28
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0804
---

Previous quiz answer — System Design · PDF #803
Topic: What is service mesh?
What should you check before replacing the networking plugin?

B. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's System Design scenario quiz · PDF #804

Interview topic: Explain platform engineering.

A platform team builds a self-service workflow, but product teams bypass it because failures are opaque and common service requirements are unsupported.

Which improvement best supports useful adoption?

A. Observe user workflows, provide a supported path with actionable errors, and measure successful task completion and operational outcomes.
B. Add more options without understanding the target workflow.
C. Require adoption by counting portal logins alone.
D. Hide validation failures and silently change user requests.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SystemDesign #SoftwareEngineering #DistributedSystems
