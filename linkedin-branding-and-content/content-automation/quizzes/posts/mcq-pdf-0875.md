---
date: 2032-11-20
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0875
---

Previous quiz answer — SRE & Engineering Judgement · PDF #874
Topic: Describe a security incident response.
Which response is most appropriate?

D. Contain exposure by revoking or rotating access, preserve relevant evidence, assess scope and coordinate the incident response.

Why: Credential exposure requires containment and investigation, not merely file deletion. Preserve useful evidence, examine access and affected resources, and coordinate recovery under incident ownership. Avoid destructive actions that unnecessarily erase evidence.

Practical takeaway: Verify the old credential is rejected and track all consumers that need the replacement.

Today's SRE & Engineering Judgement scenario quiz · PDF #875

Interview topic: Explain how you handled alert fatigue.

An on-call engineer receives hundreds of pages for short spikes that do not require action, and misses a sustained customer-impacting failure.

Which change most directly improves paging usefulness?

A. Escalate every informational log line to a production incident.
B. Page every metric threshold breach with the same severity.
C. Page on actionable sustained symptoms tied to service objectives, with ownership, routing and suitable grouping.
D. Disable the entire monitoring system to eliminate noise.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
