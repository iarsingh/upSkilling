---
date: 2029-01-22
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0708
---

Previous quiz answer — Linux, Networking & Security · PDF #707
Topic: What is encryption in transit?
What should the team do instead?

B. Validate the hostname, certificate chain, validity period and trust configuration, then repair the specific mismatch.

Why: Encrypted transport and peer authentication are related but distinct. Certificate validation checks trusted identity and context, not just connectivity. Preserve secret-key handling and test renewal behavior.

Practical takeaway: Monitor expiry and automate a renewal check that exercises a real validating client.

Today's Linux, Networking & Security scenario quiz · PDF #708

Interview topic: Explain IAM principles.

A workload uses a shared administrator credential to read one service-specific resource. The credential can be reused outside the intended deployment context.

Which access design best reduces this exposure?

A. Use a network address alone as proof of application identity.
B. Keep a permanent administrator key but hide its filename.
C. Treat successful authentication as permission for every resource.
D. Use a dedicated, narrowly authorized workload identity with constrained trust and short-lived credentials where supported.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
