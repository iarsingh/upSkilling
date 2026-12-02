# Validation record

Verified locally on November 10, 2026, using Python 3.13.5.

- **20 automated tests passed**, including actual ephemeral-localhost HTTP requests, SQLite persistence, concurrent promotion races, backpressure, provider failures, malformed requests, release expiry, corpus/prompt/model mismatch, rollback and trace privacy.
- **Demo evaluation: 6/6 passed.** A separate CLI smoke test verified evaluation, promotion, inference under v2, rollback, persisted v1 state and a nonzero exit for an intentionally failed latency gate.
- **Real local inference exercised** with the existing Ollama `llama3.2:3b` model. No new model was downloaded.
- **Real-model evaluation: 4/6 passed.** Every source/abstention check passed. The latency and credentials answers failed the required-phrase check. The CLI exited 1 for this failed evaluation; attempting promotion exited 2 and left v1 active.

The captured [real-model evaluation report](ollama-evaluation.json) contains exact per-case outcomes. Observed model-call latency was approximately 7.3–12.4 seconds on this machine; the no-evidence refusal took about 4 milliseconds because it bypasses the model. This single six-case run is a functional check, not a load benchmark or a statistical quality estimate. Outputs may vary between runs, model versions and hardware.

The failed generation checks are deliberately preserved. They may reflect omissions or acceptable paraphrases; this keyword evaluator cannot distinguish them. A reviewed semantic rubric and retained/redacted evaluation outputs would support that investigation. The existing gate should not be weakened solely to make this sample green.

GitHub Actions configuration is included for use when this folder becomes a standalone repository; no hosted workflow run or deployment was performed.
