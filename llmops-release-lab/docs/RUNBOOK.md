# Local operations

## Startup and state

Run commands from the project root using Python 3.11+. No dependency installation is required. Default state is `.runtime/lab.sqlite3`. Use `python3 -m llmops --db /tmp/experiment.sqlite3 status` to create an isolated experiment. Knowledge and evaluation data are tracked JSON files. Stop the API with Ctrl-C.

To start a clean demo, choose a fresh database path rather than deleting existing evidence. Back up the SQLite database while all API/CLI writers are stopped, or use SQLite's backup API for a consistent live snapshot.

## Browser playground

Open `http://127.0.0.1:8088/`, select an example or enter a question, and click **Generate answer**. The same API process serves the UI and assets. `/ui` and `/dashboard` are aliases. Raw endpoint information is at `/api`. The page shows provider, prompt, request/error counts, answer evidence and trace metadata. API connectivity is not proof that the model is ready.

After changing server code, stop the running server with Ctrl+C, restart from the project directory, and reload the page. A running Python process does not automatically reload changes.

## Failure drills

| Symptom | Inspect | Action |
| --- | --- | --- |
| Address already in use | Another API instance on port 8088 | Stop it or pass `serve --port 8089` |
| HTTP 400 | JSON body and question type/length | Send a JSON object with a nonempty question of at most 2000 characters |
| HTTP 413 | Body size or missing content length | Keep JSON under 16 KiB and use a client that sets Content-Length |
| HTTP 429 | Inference concurrency | Retry with backoff; reduce client load; default admits two requests per process |
| HTTP 502 | Ollama process, model availability, timeout | Start Ollama; pull the configured model; try a smaller model |
| Insufficient evidence | Query terms and knowledge base | Add curated relevant content and regenerate evaluation evidence |
| Failed quality gate | Per-case source, keyword and latency results | Investigate retrieval/answer failures; do not promote by relaxing checks blindly |
| Promotion denied | Dataset, fingerprint, freshness and current version | Evaluate canonical data under the same provider/model configuration |
| Rollback denied | Latest release action | Only the immediately preceding promotion can be rolled back once |

`/health` checks application liveness and database access. It does not call the model. Test a representative `/v1/ask` request to check the full path.

## Inspect persisted metadata

```bash
python3 - <<'PY'
import sqlite3
with sqlite3.connect('.runtime/lab.sqlite3') as db:
    for row in db.execute('SELECT id, version, status, latency_ms, source_ids FROM traces ORDER BY created DESC LIMIT 10'):
        print(row)
    for row in db.execute('SELECT previous, current, action, evaluation_id FROM releases ORDER BY id DESC LIMIT 10'):
        print(row)
PY
```

## Automated checks

```bash
python3 -m unittest discover -s tests -v
python3 -m llmops evaluate --version v2
```

Tests create temporary databases; HTTP integration tests bind ephemeral localhost ports. Ollama transport tests are mocked and do not require a downloaded model. No external calls occur in the deterministic test suite. The CI workflow runs these same checks in demo mode; run real-model evaluation separately on a machine with Ollama and enough memory.
