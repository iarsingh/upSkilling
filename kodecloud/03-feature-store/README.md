# Point-in-time and online features

Install `requirements-tools.txt` first. Run from the `kodecloud` root:

```bash
.venv/bin/python 03-feature-store/run.py
```

Creates a real Feast repository with a Parquet offline source, a customer entity,
a typed feature view, a file registry, and a SQLite online store. Materializes features,
retrieves customer 0 online, and retrieves historical features using entity timestamps.

Inspect `artifacts/feature_store.yaml`, `customers.parquet`, `registry.db`,
`online_store.db`, `online.json`, and `historical.csv`.
No Redis server or managed feature service is required.

Try: move the entity query timestamp before the source event. The historical lookup should
return missing features instead of leaking future values. Try an unknown customer ID online.


Pass `--output /path/to/new/artifacts` to keep multiple independent runs.
