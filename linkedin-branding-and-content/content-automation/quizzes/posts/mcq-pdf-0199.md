---
date: 2028-07-26
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0199
---

Previous quiz answer — Kubernetes · PDF #198
Topic: Explain Cilium.
What should you check before replacing the networking plugin?

D. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's Kubernetes scenario quiz · PDF #199

Interview topic: What are common Kubernetes failures?

A pod repeatedly restarts after a rollout. Its current log is empty because the failing process exits quickly.

Which evidence should you collect first?

A. Grant cluster-admin to the application as the first fix.
B. Delete all affected pods before preserving evidence.
C. Increase every limit without checking the failure reason.
D. Inspect pod events, termination reasons and previous-container logs before changing deployment settings.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
