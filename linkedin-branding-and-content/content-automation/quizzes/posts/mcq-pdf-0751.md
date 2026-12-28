---
date: 2029-03-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0751
---

Previous quiz answer — Linux, Networking & Security · PDF #750
Topic: Explain telnet troubleshooting.
Which implementation change makes the automation result more reliable?

D. Bound external calls, inspect exit status and expected response semantics, and propagate a meaningful failure.

Why: Command success and business success are not always equivalent. Validate the expected response, use timeouts, handle failures explicitly and protect shell arguments. Retries need bounded policies and safe side effects.

Practical takeaway: Test timeout, nonzero exit, malformed response and partial-output cases.

Today's Linux, Networking & Security scenario quiz · PDF #751

Interview topic: What is Linux namespace?

A compromised container runs as root, has broad Linux capabilities and can access the host runtime socket.

Which change most directly reduces the potential host impact?

A. Assume a separate process namespace alone prevents all host compromise.
B. Remove unnecessary privileges and host access, use a non-root identity where practical, and apply suitable runtime isolation controls.
C. Keep the runtime socket mounted but rename its path.
D. Add application replicas without changing privileges.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
