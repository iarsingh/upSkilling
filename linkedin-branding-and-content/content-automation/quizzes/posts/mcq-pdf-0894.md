---
date: 2033-01-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0894
---

Previous quiz answer — SRE & Engineering Judgement · PDF #893
Topic: Explain cluster autoscaler issues.
Which response addresses both workload and infrastructure scaling?

C. Inspect pending-pod scheduling constraints and node-pool limits while verifying HPA metrics and resource requests.

Why: HPA changes replica counts, VPA concerns resource sizing, and node autoscaling addresses eligible unschedulable demand under configured limits. These control loops solve different problems and must be tested together.

Practical takeaway: Measure time from a demand spike to ready new capacity, including quota and image-pull delays.

Today's SRE & Engineering Judgement scenario quiz · PDF #894

Interview topic: Describe API latency troubleshooting.

A latency alert fires after a release. Several services show errors, but the team has not identified where requests begin to queue or which errors are downstream symptoms.

Which investigation is strongest?

A. Assume the service with the largest log volume must be the root cause.
B. Increase every timeout before locating the source of waiting.
C. Correlate request timing, dependency errors and release events across the affected path, while checking the quality and sampling of the evidence.
D. Compare unrelated time windows and treat correlation as proof.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
