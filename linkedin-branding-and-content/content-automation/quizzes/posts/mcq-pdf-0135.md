---
date: 2028-02-27
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0135
---

Previous quiz answer — Kubernetes · PDF #134
Topic: Explain LoadBalancer service.
What should you check before replacing the networking plugin?

A. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's Kubernetes scenario quiz · PDF #135

Interview topic: What is HPA?

During a platform review, the team needs adjustment of replica count based on configured resource or other metrics.

Which component or service most directly matches this requirement?

A. StorageClass
B. PersistentVolume
C. HorizontalPodAutoscaler
D. VerticalPodAutoscaler

Which option would you choose, and why? The answer will appear in the next quiz post.

#Kubernetes #PlatformEngineering #DevOps
