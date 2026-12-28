---
date: 2029-10-09
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0968
---

Previous quiz answer — SRE & Engineering Judgement · PDF #967
Topic: Explain debugging service discovery issues.
What should you check before replacing the networking plugin?

D. Inspect Service selectors, ready endpoints, target ports and relevant connectivity policies.

Why: Traffic needs a consistent chain from Service selection to ready endpoints and listening ports. DNS, proxying, ingress and network policy are separate layers. Inspect the failing layer before making cluster-wide changes.

Practical takeaway: Compare a direct pod test, a Service test and an external-route test to localize the failure.

Today's SRE & Engineering Judgement scenario quiz · PDF #968

Interview topic: Describe production traffic migration.

A candidate release passes unit tests, but a small production cohort shows higher error rates than the stable version.

Which rollout control best limits customer impact?

A. Pause or revert the candidate using predefined error and latency guardrails, while retaining a known-good artifact.
B. Rebuild a different artifact during promotion without repeating validation.
C. Compare only the number of deployment steps completed.
D. Continue to full traffic because the build passed.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
