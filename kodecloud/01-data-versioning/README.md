# Data and model versioning

Install `requirements-tools.txt` first. Run from the `kodecloud` root:

```bash
.venv/bin/python 01-data-versioning/run.py
```

Uses real DVC inside an isolated generated Git repository. Creates a local disk remote,
tracks synthetic customer data and model weights, pushes two data versions, deliberately corrupts generated files,
and restores it with DVC. Exact byte comparison verifies recovery.

Inspect `artifacts/versions.json`, `artifacts/repo/model.json.dvc`, `artifacts/repo/customers.csv.dvc`, `artifacts/remote/`, and `artifacts/verification.json`.
The outer workspace Git repository is never initialized or committed by this lab.

Try: change the data seed in `mlops/dvc_lab.py`, rerun, and inspect the changed content hash.
Use `git -C 01-data-versioning/artifacts/repo status` to see DVC metadata ready to commit.


Pass `--output /path/to/new/artifacts` to keep multiple independent runs.
