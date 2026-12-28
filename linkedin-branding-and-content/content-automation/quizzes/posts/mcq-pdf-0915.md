---
date: 2029-08-17
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0915
---

Previous quiz answer — SRE & Engineering Judgement · PDF #914
Topic: Describe SSL certificate outage handling.
What should the team do instead?

C. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.

Why: Encrypted transport and peer authentication are related but distinct. Certificate validation checks trusted identity and context, not just connectivity. Preserve secret-key handling and test renewal behavior.

Practical takeaway: Monitor expiry and automate a renewal check that exercises a real validating client.

Today's SRE & Engineering Judgement scenario quiz · PDF #915

Interview topic: Explain how you secure Kubernetes.

A team is preparing a production platform. It has working deployment scripts but no agreed identity boundary, release evidence or recovery objective.

Which foundation should be established before broad rollout?

A. Use a shared administrator account and rely on manual memory for recovery.
B. Define scoped identity, trusted release artifacts, observable service objectives and a tested recovery path for the target workload.
C. Choose more tools without identifying owners or service requirements.
D. Call the design production-ready solely because one deployment succeeded.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
