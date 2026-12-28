---
date: 2033-05-25
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0955
---

Previous quiz answer — SRE & Engineering Judgement · PDF #954
Topic: Describe implementing GitOps at scale.
Why does this happen, and how should the intended change be retained?

D. The controller reconciles declared desired state; record the intended change in the approved source of truth.

Why: Reconciliation compares live resources with declared desired state. Emergency changes need an explicit process to update that state and preserve an audit trail. The source of truth and reconciliation policy should be documented.

Practical takeaway: After emergency recovery, reconcile the durable configuration so the next sync does not undo the fix.

Today's SRE & Engineering Judgement scenario quiz · PDF #955

Interview topic: Explain improving developer productivity.

A platform team builds a self-service workflow, but product teams bypass it because failures are opaque and common service requirements are unsupported.

Which improvement best supports useful adoption?

A. Require adoption by counting portal logins alone.
B. Observe user workflows, provide a supported path with actionable errors, and measure successful task completion and operational outcomes.
C. Add more options without understanding the target workflow.
D. Hide validation failures and silently change user requests.

Which option would you choose, and why? The answer will appear in the next quiz post.

#SRE #PlatformEngineering #EngineeringLeadership
