---
date: 2029-02-07
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0724
---

Previous quiz answer — Linux, Networking & Security · PDF #723
Topic: What is jump server?
Which fix best preserves a controlled permission boundary?

B. Check the service identity and directory traversal requirements, then grant only the needed read and traversal access.

Why: Unix permissions depend on the accessing identity, file mode, directory traversal and any additional access controls. Fix the minimum required access rather than broadly weakening the filesystem boundary.

Practical takeaway: Test access as the actual service identity and verify an unrelated identity remains denied.

Today's Linux, Networking & Security scenario quiz · PDF #724

Interview topic: Explain SSH hardening.

A service credential is rotated in the secret store, but long-running clients continue using the previous value and begin failing.

Which rotation design best addresses this failure?

A. Update the store and assume every client automatically reloads it.
B. Coordinate credential overlap where supported, client refresh or restart behavior, revocation and verification.
C. Keep all historical credentials valid forever.
D. Commit the replacement credential to source control for easier rollout.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
