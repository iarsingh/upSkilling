---
date: 2031-01-01
slot: 02:00
format: mcq
status: scheduled
questionId: pdf-0580
---

Previous quiz answer — GCP & Cloud · PDF #579
Topic: What is Deployment Manager?
Which workload controller is the best fit?

A. A DaemonSet targeting the eligible nodes.

Why: A DaemonSet reconciles a pod on each eligible node. Deployments manage replicated stateless workloads, StatefulSets support stable identity, and Jobs or CronJobs manage finite or scheduled work. A pod is the execution unit, not a general replacement for these controllers.

Practical takeaway: Check node selectors, tolerations and resource requests when a DaemonSet pod is missing from a node.

Today's GCP & Cloud scenario quiz · PDF #580

Interview topic: Explain Artifact Registry.

During a platform review, the team needs managed storage and access control for software artifacts such as container images.

Which component or service most directly matches this requirement?

A. Dataproc
B. Artifact Registry
C. Secret Manager
D. Cloud Build

Which option would you choose, and why? The answer will appear in the next quiz post.

#GCP #CloudComputing #CloudEngineering
