---
date: 2029-02-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0723
---

Previous quiz answer — Linux, Networking & Security · PDF #722
Topic: Explain bastion hosts.
Which fix best preserves a controlled permission boundary?

A. Check the service identity and directory traversal requirements, then grant only the needed read and traversal access.

Why: Unix permissions depend on the accessing identity, file mode, directory traversal and any additional access controls. Fix the minimum required access rather than broadly weakening the filesystem boundary.

Practical takeaway: Test access as the actual service identity and verify an unrelated identity remains denied.

Today's Linux, Networking & Security scenario quiz · PDF #723

Interview topic: What is jump server?

A service cannot read a configuration file. A teammate suggests making the entire directory world-writable.

Which fix best preserves a controlled permission boundary?

A. Assume file ownership is irrelevant to the service account.
B. Check the service identity and directory traversal requirements, then grant only the needed read and traversal access.
C. Recursively set every file and directory to unrestricted permissions.
D. Run every application as an unrestricted administrator.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
