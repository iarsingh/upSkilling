---
date: 2027-09-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0222
---

Previous quiz answer — Containers · PDF #221
Topic: Explain tmpfs mounts.
Which design best meets a requirement to retain that data across replacement?

A. Use storage with the required persistence and access semantics, and test restore and attachment behavior.

Why: Container writable layers are not a durable data strategy. Persistent volumes, managed storage and backups have different guarantees. Check access modes, failure domains, consistency and recovery objectives, not just the existence of a mount.

Practical takeaway: Replace the workload deliberately and verify both data survival and recovery from backup.

Today's Containers scenario quiz · PDF #222

Interview topic: What is container isolation?

A compromised container runs as root, has broad Linux capabilities and can access the host runtime socket.

Which change most directly reduces the potential host impact?

A. Keep the runtime socket mounted but rename its path.
B. Assume a separate process namespace alone prevents all host compromise.
C. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.
D. Add application replicas without changing privileges.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
