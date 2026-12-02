# Architecture decisions and boundaries

## Decision 1: Model-independent application core

`Lab` owns retrieval, inference coordination, telemetry and releases. HTTP and CLI call the same core so evaluations exercise the actual request path. The demo provider is extractive and repeatable. Ollama supplies real generation using an HTTP transport boundary that tests can replace. There are no import-time servers, databases, or model downloads.

Tradeoff: the demo provider ignores prompt wording; its green evaluation validates plumbing, retrieval and gates, not prompt quality. Compare prompts with a real model and a larger representative dataset before claiming a quality improvement.

## Decision 2: Keep storage small but release changes atomic

SQLite WAL permits local readers while writes are serialized. Each operation closes its connection. `BEGIN IMMEDIATE` serializes evidence validation, active-pointer update and release audit insertion across local processes; a process-local lock alone would not provide this protection. A bounded semaphore caps concurrent inference per API process. An in-flight request holds its chosen version while a new release affects subsequent requests.

Tradeoff: multiple API workers have independent concurrency budgets. WAL is suitable for a local disk, not a shared network filesystem. At scale, use a transactional database, distributed admission control and separate online inference from batch evaluations.

## Decision 3: Require evidence tied to the configuration

A SHA-256 fingerprint covers prompt text, corpus contents, model name, provider, retriever identifier, generation settings and evaluator identifier. Reports also hash their dataset. Promotion compares the report against the canonical dataset and current fingerprint, requires all cases to pass and expires evidence after 24 hours. A failed validation leaves the active pointer unchanged. Rollback is audited and allowed only immediately after a promotion.

Tradeoff: model names may refer to mutable weights; record immutable model digests in a production registry. The retriever/evaluator version strings require a developer to bump them when implementations change. The local operator controls the database, source code, evaluation thresholds and files, so this is an engineering safeguard rather than a security boundary. Revalidate an existing active release after configuration changes; this prototype validates configuration at promotion time, not on every inference.

## Decision 4: Separate operational telemetry from prompt content

Traces persist IDs, metadata, latency, status and character counts. They do not persist prompt or generated answer content. Evaluation reports store the curated input questions and case outcomes. Metrics aggregate persisted trace rows, including evaluation traffic.

Tradeoff: no semantic debugging from historical traces, token accounting, p95 histogram or provider usage costs. Large trace tables need retention and preaggregation. A production design would add scoped trace sampling, redaction, explicit retention and histogram metrics with low-cardinality labels.

## Decision 5: Baseline quality gates that can be explained

Evaluation checks expected retrieved source, required answer phrases, abstention on an out-of-domain case and individual request latency. All cases must pass; failures return a nonzero CLI exit code. The retrieval method is normalized lexical overlap with a score floor rather than a downloaded embedding model.

Tradeoff: retrieved source presence does not prove generated answer faithfulness or even correct citations. Keyword checks can reward copying and penalize correct paraphrases. The six fixtures are regression examples, not statistical evidence. Next steps: held-out datasets, retrieval recall@k, citation verification, human-reviewed faithfulness, injection tests, bootstrap confidence intervals and paired comparisons against a baseline. Include cold/warm model latency separately and measure percentiles under concurrent load.
