---
date: 2028-12-02
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0657
---

Previous quiz answer — Linux, Networking & Security · PDF #656
Topic: Explain file permissions.
Which fix best preserves a controlled permission boundary?

A. Check the service identity and directory traversal requirements, then grant only the needed read and traversal access.

Why: Unix permissions depend on the accessing identity, file mode, directory traversal and any additional access controls. Fix the minimum required access rather than broadly weakening the filesystem boundary.

Practical takeaway: Test access as the actual service identity and verify an unrelated identity remains denied.

Today's Linux, Networking & Security scenario quiz · PDF #657

Interview topic: What is chmod?

During a platform review, the team needs changes to Unix file mode permission bits.

Which component or service most directly matches this requirement?

A. chown
B. rsync
C. chmod
D. Wireshark

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
