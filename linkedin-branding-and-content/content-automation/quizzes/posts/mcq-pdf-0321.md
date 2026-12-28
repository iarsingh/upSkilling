---
date: 2029-05-06
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0321
---

Previous quiz answer — CI/CD & GitOps · PDF #320
Topic: Explain deployment metrics.
Which workload controller is the best fit?

B. A DaemonSet targeting the eligible nodes.

Why: A DaemonSet reconciles a pod on each eligible node. Deployments manage replicated stateless workloads, StatefulSets support stable identity, and Jobs or CronJobs manage finite or scheduled work. A pod is the execution unit, not a general replacement for these controllers.

Practical takeaway: Check node selectors, tolerations and resource requests when a DaemonSet pod is missing from a node.

Today's CI/CD & GitOps scenario quiz · PDF #321

Interview topic: What is deployment frequency?

A team deploys more often but customer-impacting failures also rise. Leadership asks whether faster deployment alone proves delivery performance improved.

Which measurement approach is strongest?

A. Assess delivery speed together with stability and recovery measures, using consistent definitions and context.
B. Shorten reported recovery time by excluding difficult incidents without disclosure.
C. Use deployment count as the sole measure of engineering quality.
D. Compare unrelated teams’ raw numbers without understanding their systems.

Which option would you choose, and why? The answer will appear in the next quiz post.

#DevOps #GitOps #CICD
