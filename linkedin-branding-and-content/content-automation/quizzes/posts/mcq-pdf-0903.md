---
date: 2029-08-05
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0903
---

Previous quiz answer — SRE & Engineering Judgement · PDF #902
Topic: Describe an IaC governance project.
Which change makes the control enforceable?

D. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.

Why: Policy enforcement requires a decision that affects resource admission or promotion. Roll out rules carefully, verify allowed and denied paths, and make exceptions accountable, scoped and time-bounded.

Practical takeaway: Test the actual deployment failure path; the presence of a policy file does not establish enforcement.

Today's SRE & Engineering Judgement scenario quiz · PDF #903

Interview topic: Explain secret management implementation.

A pod needs to read one configuration resource in its namespace, but its service account currently has cluster-wide administrative permissions.

Which adjustment best reduces unnecessary access?

A. Use a dedicated identity and a narrowly scoped role and binding for the required resource operations.
B. Use the same administrative identity for every workload.
C. Encode the service account token in Base64 and retain all permissions.
D. Keep cluster-admin because the pod is in its own namespace.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
