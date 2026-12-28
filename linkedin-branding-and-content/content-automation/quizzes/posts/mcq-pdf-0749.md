---
date: 2032-01-31
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0749
---

Previous quiz answer — Linux, Networking & Security · PDF #748
Topic: Explain wget.
Which implementation change makes the automation result more reliable?

C. Bound external calls, inspect exit status and expected response semantics, and propagate a meaningful failure.

Why: Command success and business success are not always equivalent. Validate the expected response, use timeouts, handle failures explicitly and protect shell arguments. Retries need bounded policies and safe side effects.

Practical takeaway: Test timeout, nonzero exit, malformed response and partial-output cases.

Today's Linux, Networking & Security scenario quiz · PDF #749

Interview topic: What is nc command?

An automation script reports success even when an HTTP dependency times out, because the script ignores the command’s exit status.

Which implementation change makes the automation result more reliable?

A. Check only whether the command printed any output.
B. Bound external calls, inspect exit status and expected response semantics, and propagate a meaningful failure.
C. Interpolate untrusted input into shell commands without quoting or validation.
D. Retry forever without a time budget.

Which option would you choose, and why? The answer will appear in the next quiz post.

#Linux #Networking #DevSecOps
