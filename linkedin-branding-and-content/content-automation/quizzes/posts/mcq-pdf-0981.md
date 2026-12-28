---
date: 2033-07-24
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0981
---

Previous quiz answer — SRE & Engineering Judgement · PDF #980
Topic: Describe your approach to system design interviews.
Which design practice most directly reduces this contract risk?

B. Define ownership and semantic contracts, test representative consumer behavior, and version incompatible changes.

Why: API and domain boundaries concern meaning and ownership, not only syntax. Explicit contracts and compatibility tests expose semantic breaks. Architecture patterns provide structures but do not replace clear invariants and operational responsibilities.

Practical takeaway: Document the business meaning, allowed states and compatibility policy for each shared contract.

Today's SRE & Engineering Judgement scenario quiz · PDF #981

Interview topic: Explain how you stay updated.

A platform team builds a self-service workflow, but product teams bypass it because failures are opaque and common service requirements are unsupported.

Which improvement best supports useful adoption?

A. Require adoption by counting portal logins alone.
B. Hide validation failures and silently change user requests.
C. Observe user workflows, provide a supported path with actionable errors, and measure successful task completion and operational outcomes.
D. Add more options without understanding the target workflow.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
