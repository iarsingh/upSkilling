# LLMOps Release Lab

A local incident-assistance RAG service with **evaluation-gated prompt releases**, rollback, and inference telemetry. Built as a portfolio project for discussing senior engineering decisions: reproducibility, failure handling, release safety, privacy, and operational tradeoffs.

Python 3.11+ is the only requirement for the API, demo provider, evaluation runner, SQLite storage, and automated tests. No API keys or paid services are required. Real local generation uses an optional Ollama installation.

## Run in two minutes

```bash
cd /Users/akhileshsingh/Documents/upSkilling/llmops-release-lab
python3 -m unittest discover -s tests -v
python3 -m llmops serve
```

## Check it in your browser

Open **http://127.0.0.1:8088/** (also available at `/ui` and `/dashboard`). Select a sample question or type your own, then click **Generate answer**. The playground displays the response, ranked source documents, round-trip response time, model, prompt version, and trace ID. The header shows API connectivity; request/error counts come from the metrics endpoint.

The page clearly identifies demo mode and Ollama mode. Demo answers are extracts; restart with `python3 -m llmops --provider ollama serve` to use a real local LLM. Refresh after restarting. If an old server still shows JSON or a 404, stop it with Ctrl+C and restart it from this project folder. No frontend build or second server is needed. The UI uses local CSS and JavaScript without CDN dependencies.

The API directory is available at `/api`, liveness at `/health`, and metrics at `/metrics`. You can also call the inference API from another terminal:

```bash
curl http://127.0.0.1:8088/health
curl -s http://127.0.0.1:8088/v1/ask \
  -H 'Content-Type: application/json' \
  -d '{"question":"How do I handle model memory pressure?"}'
curl http://127.0.0.1:8088/metrics
```

The response includes an answer, ranked evidence, trace ID, prompt version, and provider. The default `demo` provider returns deterministic extracts from the knowledge base; it exercises the workflow without running a language model. It cannot demonstrate generative answer quality or improvements between prompts.

For a terminal-only demo:

```bash
python3 -m llmops ask 'How do I investigate deployment failures?'
```

## Demonstrate a safe release

```bash
python3 -m llmops status
python3 -m llmops evaluate --version v2
# Copy the report's "id" into the next command:
python3 -m llmops promote EVALUATION_ID
python3 -m llmops ask 'What checks are required before promoting a prompt?'
python3 -m llmops rollback
python3 -m llmops status
```

Promotion requires a passing evaluation generated within 24 hours against the canonical dataset and matching prompt, corpus, provider, model name, retriever version, and generation settings. Every case must meet the source, keyword, and configured per-request latency gates. The default latency budget is 60 seconds; override with `evaluate --max-latency-ms 5000` for an experiment. CLI evaluation exits nonzero when the gate fails. Promotion and its audit record commit in a single SQLite transaction; rollback restores the immediately preceding promoted version. Repeated rollback is rejected.

An API process sees subsequent CLI promotions because it reads the active pointer from SQLite for each request. An in-flight request retains the version captured at its start.

## Use a real local LLM

Install Ollama separately, start it, and download a model that fits your machine:

```bash
ollama serve
# Separate terminal; if the desktop app is already running, skip ollama serve.
ollama pull llama3.2:3b

python3 -m llmops --provider ollama ask 'How do I reduce inference latency?'
python3 -m llmops --provider ollama serve
python3 -m llmops --provider ollama evaluate --version v2
python3 -m llmops --provider ollama promote EVALUATION_ID
```

Stop an existing demo server before starting the Ollama server on the same API port. Use the same provider and model flags for evaluation and promotion. You can also set `LLMOPS_PROVIDER`, `LLMOPS_MODEL`, and `OLLAMA_URL`. Global CLI flags go **before** the subcommand. Use `--db /path/to/lab.sqlite3` for isolated experiments; run from the project directory so the bundled data stays available.

The adapter calls [`POST /api/chat`](https://github.com/ollama/ollama/blob/main/docs/api.md) with nonstreaming messages, temperature zero, a 256-token generation limit, and a 30-second request timeout. Offline or invalid responses fail explicitly; they never fall back to demo output. Keyword evaluation is deliberately strict and real-model paraphrases may fail. Inspect failures before changing the dataset or gate. The automated transport tests use a fake Ollama response; a downloaded model is needed to validate actual generation.

## Architecture

```mermaid
flowchart LR
    Client --> HTTP[Loopback HTTP API]
    HTTP --> Validation[Validation and concurrency limit]
    Validation --> Retrieval[Token cosine retrieval]
    Retrieval --> Provider[Demo or Ollama adapter]
    Provider --> Trace[SQLite metadata traces]
    SQLite[(SQLite active prompt)] --> Validation
    Dataset[Versioned evaluation cases] --> Runner[Evaluation CLI]
    Runner --> Validation
    Runner --> Evidence[Persisted evaluation evidence]
    Evidence --> Gate[Fingerprint and freshness gate]
    Gate --> SQLite
    Gate --> Audit[Atomic release audit]
    HTTP --> Metrics[Prometheus text metrics]
```

| Capability | Implementation |
| --- | --- |
| Knowledge retrieval | Deterministic token-set cosine ranking; minimum score; top two documents |
| Missing evidence | Explicit abstention before model invocation |
| Prompt registry | `v1` and `v2` in `llmops/core.py` |
| Release governance | Passing canonical evaluation, configuration fingerprint, 24-hour expiry |
| Persistence | SQLite WAL; separate connection per operation; transactionally committed promotion/rollback |
| Backpressure | Per-process bounded inference semaphore; HTTP 429 when full |
| Observability | Request IDs, latency, status, source IDs, provider/model and input/output character counts |
| Privacy | Request and answer text excluded from traces and access logs; evaluation reports store curated questions |
| Interface | Browser playground at `/`, API directory at `/api`, `/health`, `/v1/ask`, `/metrics`; operator mutations through CLI |
| CI | Python 3.11–3.13 tests and deterministic evaluation artifact |

`/health` is a liveness check with active configuration, not proof that Ollama is ready. Metrics count admitted inference attempts, including evaluation requests; rejected requests are not persisted. Metrics are recomputed from SQLite and survive restarts. Input/output counts are characters, not tokenizer usage or monetary cost.

## Verified locally

22 automated tests passed; the deterministic evaluation passed 6/6 cases. Real Ollama inference was also exercised: 4/6 cases passed, and the release gate blocked promotion because two keyword checks failed. See the [validation record](docs/VALIDATION.md) for measured results and limitations.

## Project map

```text
llmops/         Core domain logic, HTTP adapter, CLI, Ollama transport and static browser UI
 data/          Knowledge documents and canonical evaluation fixtures
 tests/         Unit, persistence, release and real-localhost HTTP tests
 docs/          Architecture decisions, operations and interview walkthrough
 .github/       Standalone repository CI workflow
 .runtime/      Generated local SQLite database (ignored)
```

The workflow assumes this folder is the root of its own repository. When keeping it inside the parent workspace repository, copy/adapt the workflow into the parent's `.github/workflows` with a project working directory.

## Scope and honest portfolio positioning

This is a functional local reference implementation, not evidence of production traffic or eight years of employment. Describe what you implemented, measured, and tested. Use [the interview guide](docs/SHOWCASE.md) to demonstrate senior-level reasoning without inventing impact metrics.

Known limits: five knowledge documents and six evaluation cases; lexical retrieval; heuristic answer checks rather than semantic faithfulness; model tags rather than immutable weight digests; no auth, TLS, tenant isolation, distributed quota, load benchmark, streaming, or hosted monitoring. A system prompt is not an injection defense. The standard-library HTTP server binds to loopback and is intended for a trusted local demo. See [architecture decisions](docs/ARCHITECTURE.md) and [operations](docs/RUNBOOK.md) for extension paths and failure drills.
