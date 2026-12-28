---
date: 2029-10-13
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0972
---

Previous quiz answer — SRE & Engineering Judgement · PDF #971
Topic: Explain managing secrets securely.
Which adjustment best reduces unnecessary access?

C. Use a dedicated identity and a narrowly scoped role and binding for the required resource operations.

Why: Namespaces organize resources but do not automatically provide every security boundary. Authorization is determined by identity and granted permissions. Separate sensitive credentials from ordinary configuration and restrict access to both as needed.

Practical takeaway: Exercise an allowed action and a forbidden action using the workload identity.

Today's SRE & Engineering Judgement scenario quiz · PDF #972

Interview topic: Describe handling insider security risks.

A production credential appears in an unauthorized location. The team does not yet know whether it has been used.

Which response is most appropriate?

A. Post the credential in a broader channel to ask who recognizes it.
B. Contain exposure by revoking or rotating access, preserve relevant evidence, assess scope and coordinate the incident response.
C. Delete the visible copy and assume the credential is safe.
D. Wait for confirmed misuse before limiting access.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
