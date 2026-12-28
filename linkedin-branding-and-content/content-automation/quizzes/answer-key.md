# MCQ answer key

Editorial reference. Answers are not included in the scheduled quiz captions.

## devsecops-01 — DevSecOps

A CI job deploys to a cloud account. Which change best reduces the risk from a leaked deployment credential?

**Answer: B.** Federated workload identity avoids storing a permanent cloud key. Scope the trust policy to the intended repository, branch or environment and grant only the deployment permissions required.

## system-design-01 — System Design

A client retries a payment request after a timeout. How can the API prevent the same operation from creating two charges?

**Answer: C.** The server must atomically associate a scoped idempotency key with the operation and its result. Repeated requests with the same key return the existing outcome; downstream payment processing must also honor the idempotency boundary.

## fde-01 — FDE

A customer asks for an AI assistant to reduce support workload. What should an FDE do first?

**Answer: A.** Observe operators, identify the actual bottleneck and measure the current process before choosing an implementation. A baseline makes later improvements measurable.

## dsa-01 — DSA

What is the worst-case time complexity of binary search on a sorted random-access array of n elements?

**Answer: D.** Each comparison removes about half of the remaining search interval. After k steps, about n / 2^k candidates remain, so the number of steps grows logarithmically.

## devsecops-02 — DevSecOps

Which control directly checks whether a deployed image matches a specific expected build artifact?

**Answer: B.** A digest identifies immutable image content. A trusted signature or provenance policy adds evidence about who produced that artifact and how. The verification policy must reject untrusted artifacts.

## system-design-02 — System Design

Thousands of cached keys expire together and overwhelm the database. Which approach directly addresses this cache stampede?

**Answer: C.** Jitter spreads expiration times. Request coalescing limits duplicate database work for the same missing key. Serving bounded stale data can provide additional protection where product requirements allow it.

## fde-02 — FDE

A proposed customer pilot requires a write permission that security will not approve. What is the best next step?

**Answer: D.** Treat the security boundary as a design constraint. Test value with a read-only recommendation workflow or an explicitly approved write path instead of bypassing the restriction.

## dsa-02 — DSA

Which algorithm finds shortest path lengths from one source in an unweighted graph?

**Answer: A.** BFS explores vertices in increasing number of edges from the source. With adjacency lists it takes O(V + E) time. Weighted graphs need different assumptions and algorithms.

## devsecops-03 — DevSecOps

A secret was committed to a repository and later deleted. What is the immediate priority?

**Answer: C.** Deleting the current file does not revoke the credential or remove existing copies. Revoke or rotate it promptly, inspect access logs, and then address repository history and prevention controls.

## system-design-03 — System Design

A message queue provides at-least-once delivery. What must a consumer expect?

**Answer: B.** At-least-once delivery permits duplicates. Make side effects idempotent or deduplicate using a durable operation identifier, with atomic handling of the side effect and processing state where required.

## fde-03 — FDE

An operator repeatedly overrides a model recommendation. What is the most useful first response?

**Answer: D.** Disagreements may expose missing context, changed policy, model errors or operator mistakes. Capture evidence and adjudicate it before using overrides as training labels.

## dsa-03 — DSA

Which data structures support an LRU cache with expected O(1) lookup, insert and eviction?

**Answer: A.** The hash map locates each list node. The doubly linked list supports constant-time removal, promotion to most-recent position, and eviction at the least-recent end. Hash table operations are expected O(1).

## devsecops-04 — DevSecOps

Which statement best describes an SBOM?

**Answer: B.** A software bill of materials records components and dependencies. It supports vulnerability and license analysis but does not prove that the software is secure or that every vulnerable component is exploitable.

## system-design-04 — System Design

A service receives repeated failures from an unavailable dependency. What does a circuit breaker primarily do?

**Answer: D.** An open circuit fails calls quickly rather than repeatedly waiting on an unhealthy dependency. A half-open state permits recovery probes. Timeouts, retry budgets and fallback behavior still need separate design.

## fde-04 — FDE

Two customer stakeholders want different features in a one-week pilot. What should the FDE propose?

**Answer: A.** A bounded pilot needs a shared decision rule and a measurable result. Agree the owner, workflow slice and success metric, and record what is excluded so tradeoffs remain visible.

## dsa-04 — DSA

For a non-empty array of signed integers, which algorithm finds the maximum sum of a non-empty contiguous subarray in O(n) time?

**Answer: C.** Track the best sum ending at each index and the best sum seen overall. Initialize from the first element rather than zero so an all-negative input returns the largest element.

## devsecops-05 — DevSecOps

What is the safest general starting point for a CI deployment role?

**Answer: B.** Apply least privilege to actions, resources and trust conditions. Separate environments where appropriate and expand access only for demonstrated requirements.

## system-design-05 — System Design

A user updates a profile and immediately reads it from a lagging replica. Which behavior can occur?

**Answer: C.** Asynchronous replication can expose stale reads. If the product needs read-your-writes behavior, route the relevant reads to a sufficiently current source or use a consistency mechanism that provides that guarantee.

## fde-05 — FDE

A team claims its pilot saves 40% of analyst time. What evidence is most useful for validating the claim?

**Answer: D.** Measure the same workflow and units under comparable conditions. Include human review, exceptions and rework; report sample size and limitations instead of extrapolating from a polished demo.

## dsa-05 — DSA

With a min-heap of size k, what is the time complexity of scanning n values to retain the k largest, for 2 ≤ k ≤ n?

**Answer: A.** Keep the current k largest elements in a min-heap. Each qualifying value replaces the heap minimum in O(log k), giving O(n log k) total time and O(k) auxiliary space.

## devsecops-06 — DevSecOps

A deployment fails a required security policy check. Which pipeline behavior makes the guardrail effective?

**Answer: B.** An enforced guardrail blocks noncompliant promotion and makes the reason actionable. Any exception path should be explicit, authorized, auditable and time-bounded.

## system-design-06 — System Design

Why is exponential backoff commonly combined with jitter for retries?

**Answer: D.** Backoff reduces retry frequency; jitter spreads retries across time. Also bound attempts and total elapsed time, respect retryable error semantics, and protect non-idempotent operations.

## fde-06 — FDE

A customer pilot works in a demo. What is the most important next step before calling it an operational handoff?

**Answer: A.** Operational readiness includes ownership, usable monitoring, access boundaries, incident procedures and tested recovery. Validate that the receiving team can operate the workflow without depending on the original builder.

## dsa-06 — DSA

Which method detects a cycle in a singly linked list using O(1) extra space?

**Answer: C.** Advance one pointer by one link and the other by two. If a cycle exists they meet; otherwise the fast pointer reaches the end. Runtime is O(n) with O(1) auxiliary space.
