---
date: 2029-02-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0741
---

Previous quiz answer — Linux, Networking & Security · PDF #740
Topic: Explain orphan process.
Which first response gives the most useful evidence?

D. Inspect service state, exit status and relevant logs, then correlate the failure with recent configuration and resource changes.

Why: System state, process status and logs help distinguish startup configuration, permission, dependency and resource failures. Diagnose the observed failure before tuning. A generic system metric does not identify the application’s root cause by itself.

Practical takeaway: Record the exact timestamp, exit reason and recent change so a corrective action can be tested.

Today's Linux, Networking & Security scenario quiz · PDF #741

Interview topic: What is shell scripting?

An automation script reports success even when an HTTP dependency times out, because the script ignores the command’s exit status.

Which implementation change makes the automation result more reliable?

A. Interpolate untrusted input into shell commands without quoting or validation.
B. Check only whether the command printed any output.
C. Retry forever without a time budget.
D. Bound external calls, inspect exit status and expected response semantics, and propagate a meaningful failure.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
