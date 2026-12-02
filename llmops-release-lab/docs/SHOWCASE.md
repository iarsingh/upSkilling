# Senior engineer portfolio walkthrough

## Five-minute demo

1. State the problem: prompt changes can silently regress a retrieval-backed operations assistant. Show the API's answer, evidence and request ID.
2. Explain why demo mode makes regression tests reproducible and why real model testing remains a separate requirement.
3. Run `python3 -m llmops evaluate --version v2`. Inspect every case and the configuration fingerprint.
4. Promote the evaluation ID and query again. Show the changed prompt version in the result. Roll back and demonstrate persistence with `status` in a new process.
5. Demonstrate a denied promotion using a nonexistent evaluation ID. Run an evaluation with `--max-latency-ms 0.000001` to show a failed gate and nonzero exit status.
6. Show `/metrics` and the tests. Explain why logging only metadata is deliberate, then acknowledge the limits of keyword checks and mutable model tags.

## Interview discussion prompts

| Topic | What to demonstrate |
| --- | --- |
| Reliability | Explicit provider failure, bounded concurrency, deadlines, persisted error traces |
| Release engineering | Atomic pointer and audit transaction, stale evidence rejection, rollback semantics |
| Reproducibility | Canonical dataset hash and configuration fingerprint; immutable model digest as a next step |
| Quality | Source checks, abstention and latency gates; explain why these do not prove semantic correctness |
| Security | Loopback binding, bounded body size, no prompt logging; explain auth and injection gaps |
| Scaling | Separate inference and evaluation workers, database migration, global quotas and async job queues |
| Cost | Local inference trades hardware and latency for no external token bill; measure tokens before claiming savings |
| Ownership | Explain implementation choices, show failure tests, distinguish measured results from planned work |

## Resume bullet templates

Use only after running and understanding the project:

- Built a local LLMOps service integrating retrieval-backed Ollama inference, versioned prompts, SQLite request telemetry and evaluation-gated releases.
- Implemented transactional prompt promotion and rollback with configuration fingerprints, canonical dataset validation and evaluation expiry.
- Added automated unit and HTTP integration tests covering provider failures, concurrency rejection, invalid requests and release safety.

Add measured latency, dataset size, actual test counts, or quality deltas only after collecting those results. Present this as a personal engineering project. Your employment duration and production ownership should reflect your actual experience.

## Suggested next iteration

Expand the knowledge base from your own sanitized runbooks. Collect at least 50–100 realistic questions, split development and held-out data, and compare prompt versions with the same model digest. Record both failed and successful examples. Add semantic evaluation only with a clear rubric, then measure concurrent latency on your actual machine. These experiments provide stronger interview evidence than adding infrastructure without a demonstrated need.
