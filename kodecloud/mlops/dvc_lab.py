"""Isolated DVC repository: local push, forced checkout and integrity verification."""
import os
import subprocess
import sys
from pathlib import Path
from .core import generate, fingerprint, save, train

def run(output):
    root = Path(output).resolve(); repo = root / "repo"; remote = root / "remote"
    repo.mkdir(parents=True, exist_ok=True); remote.mkdir(parents=True, exist_ok=True)
    def git(*args):
        subprocess.run(["git", *args], cwd=repo, check=True, capture_output=True, text=True)
    def dvc(*args):
        environment = dict(os.environ, DVC_NO_ANALYTICS="1", DVC_SITE_CACHE_DIR=str(root / "site-cache"))
        subprocess.run([sys.executable, "-m", "dvc", *args], cwd=repo, check=True, env=environment)
    if not (repo / ".git").exists(): git("init")
    if not (repo / ".dvc").exists(): dvc("init")
    if not (repo / ".dvc/config").read_text().strip():
        dvc("remote", "add", "-d", "local", str(remote))
    data = generate(); path = repo / "customers.csv"; data.to_csv(path, index=False)
    model, _ = train(data, root / "training")
    save(repo / "model.json", model)
    dvc("add", "customers.csv", "model.json"); dvc("push")
    metadata = (repo / "customers.csv.dvc").read_bytes()
    # Track a second dataset, then restore the first metadata pointer and its cached bytes.
    generate(seed=99).to_csv(path, index=False)
    dvc("add", "customers.csv"); dvc("push")
    save(root / "versions.json", {"v1": metadata.decode(), "v2": (repo / "customers.csv.dvc").read_text()})
    (repo / "customers.csv.dvc").write_bytes(metadata)
    # No user Git commits or identity changes. Only the generated isolated file is restored.
    path.write_text("deliberately corrupted\n")
    (repo / "model.json").write_text("corrupted model\n")
    dvc("checkout", "--force", "customers.csv.dvc", "model.json.dvc")
    import json
    if json.loads((repo / "model.json").read_text()) != model:
        raise RuntimeError("DVC model restore failed")
    import pandas as pd
    restored = pd.read_csv(path)
    if path.read_bytes() != data.to_csv(index=False).encode():
        raise RuntimeError("DVC restore did not reproduce exact dataset bytes")
    save(root / "verification.json", {"restored": True, "rows": len(restored), "sha256": fingerprint(data)})
