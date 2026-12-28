---
date: 2033-07-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0971
---

Previous quiz answer — SRE & Engineering Judgement · PDF #970
Topic: Describe implementing policy as code.
Which change makes the control enforceable?

A. Fail the promotion at the policy boundary with an actionable reason and an explicit, audited exception process.

Why: Policy enforcement requires a decision that affects resource admission or promotion. Roll out rules carefully, verify allowed and denied paths, and make exceptions accountable, scoped and time-bounded.

Practical takeaway: Test the actual deployment failure path; the presence of a policy file does not establish enforcement.

Today's SRE & Engineering Judgement scenario quiz · PDF #971

Interview topic: Explain managing secrets securely.

A pod needs to read one configuration resource in its namespace, but its service account currently has cluster-wide administrative permissions.

Which adjustment best reduces unnecessary access?

A. Encode the service account token in Base64 and retain all permissions.
B. Keep cluster-admin because the pod is in its own namespace.
C. Use a dedicated identity and a narrowly scoped role and binding for the required resource operations.
D. Use the same administrative identity for every workload.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
