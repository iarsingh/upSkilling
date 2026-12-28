---
date: 2029-02-03
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0720
---

Previous quiz answer — Linux, Networking & Security · PDF #719
Topic: What is RBAC security?
Which adjustment best reduces unnecessary access?

D. Use a dedicated identity and a narrowly scoped role and binding for the required resource operations.

Why: Namespaces organize resources but do not automatically provide every security boundary. Authorization is determined by identity and granted permissions. Separate sensitive credentials from ordinary configuration and restrict access to both as needed.

Practical takeaway: Exercise an allowed action and a forbidden action using the workload identity.

Today's Linux, Networking & Security scenario quiz · PDF #720

Interview topic: Explain ABAC.

A workload uses a shared administrator credential to read one service-specific resource. The credential can be reused outside the intended deployment context.

Which access design best reduces this exposure?

A. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.
B. Treat successful authentication as permission for every resource.
C. Use a network address alone as proof of application identity.
D. Keep a permanent administrator key but hide its filename.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
