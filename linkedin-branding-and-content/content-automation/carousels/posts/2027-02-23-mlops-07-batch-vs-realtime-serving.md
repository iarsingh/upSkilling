---
date: 2027-01-26
slot: 02:00
series: MLOps in Production
issue: 07
topic: "Batch vs real-time serving."
format: carousel
document: ../output/2027-02-23-mlops-07-batch-vs-realtime-serving.pdf
linkedinProfile: https://www.linkedin.com/in/iamarsingh/
status: scheduled
---

Batch vs real-time serving.
Choose batch unless the decision happens inside the request.

Real-time serving is more expensive, harder to operate and often unnecessary. Here is how I choose, and what I check when a FastAPI model service on Kubernetes gets slow.

Swipe the carousel 👉
1. Batch or real-time?
2. Real-time path
3. Load once, report readiness
4. When latency climbs
5. Serving baseline

The takeaway: Batch by default. Real-time when the request needs the answer.

Which of your real-time models could have been a batch job?

Next in MLOps in Production, Mon 8 Feb: Vertex AI vs self-managed GKE.

MLOps in Production · #07 of 8

#MLOps #MachineLearning #Kubernetes #AIEngineering #DataScience
