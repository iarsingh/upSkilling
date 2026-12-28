---
date: 2027-09-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0220
---

Previous quiz answer — Containers · PDF #219
Topic: Explain Docker volumes.
Which design best meets a requirement to retain that data across replacement?

D. Use storage with the required persistence and access semantics, and test restore and attachment behavior.

Why: Container writable layers are not a durable data strategy. Persistent volumes, managed storage and backups have different guarantees. Check access modes, failure domains, consistency and recovery objectives, not just the existence of a mount.

Practical takeaway: Replace the workload deliberately and verify both data survival and recovery from backup.

Today's Containers scenario quiz · PDF #220

Interview topic: What are bind mounts?

A stateful application restarts successfully but loses files written only to its container’s writable layer.

Which design best meets a requirement to retain that data across replacement?

A. Use storage with the required persistence and access semantics, and test restore and attachment behavior.
B. Assume every container filesystem survives pod replacement.
C. Store the only copy in a tmpfs volume.
D. Increase the replica count without coordinating shared writes.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Docker #Containers #DevSecOps
