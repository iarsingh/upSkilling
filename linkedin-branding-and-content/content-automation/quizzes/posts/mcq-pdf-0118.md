---
date: 2028-01-19
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0118
---

Previous quiz answer — Kubernetes · PDF #117
Topic: What is CNI?
What should you check before replacing the networking plugin?

D. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's Kubernetes scenario quiz · PDF #118

Interview topic: Explain CSI.

A stateful application restarts successfully but loses files written only to its container’s writable layer.

Which design best meets a requirement to retain that data across replacement?

A. Assume every container filesystem survives pod replacement.
B. Store the only copy in a tmpfs volume.
C. Increase the replica count without coordinating shared writes.
D. Use storage with the required persistence and access semantics, and test restore and attachment behavior.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
