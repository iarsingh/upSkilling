"""Real local Feast: Parquet offline store and SQLite online store."""
from datetime import datetime, timedelta, timezone
from pathlib import Path
import pandas as pd
from .core import FEATURES, save

def run(df, output):
    from feast import Entity, FeatureStore, FeatureView, Field, FileSource
    from feast.types import Float64, Int64
    root = Path(output).resolve(); root.mkdir(parents=True, exist_ok=True)
    data = df.drop(columns=["churn"]).copy()
    now = datetime.now(timezone.utc)
    data["event_timestamp"] = pd.Timestamp(now - timedelta(minutes=1))
    parquet = root / "customers.parquet"; data.to_parquet(parquet, index=False)
    (root / "feature_store.yaml").write_text(
        "project: kodecloud\nprovider: local\nregistry: registry.db\n"
        "online_store:\n  type: sqlite\n  path: online_store.db\n"
        "offline_store:\n  type: file\nentity_key_serialization_version: 3\n")
    store = FeatureStore(repo_path=str(root))
    entity = Entity(name="customer", join_keys=["customer_id"], value_type=__import__('feast').ValueType.INT64)
    view = FeatureView(name="customer_stats", entities=[entity], ttl=timedelta(days=365),
        schema=[Field(name=f, dtype=Int64 if f == "support_calls" else Float64) for f in FEATURES],
        source=FileSource(path=str(parquet), timestamp_field="event_timestamp"), online=True)
    store.apply([entity, view])
    store.materialize(start_date=now - timedelta(days=1), end_date=now)
    refs = ["customer_stats:" + f for f in FEATURES]
    online = store.get_online_features(features=refs, entity_rows=[{"customer_id": 0}]).to_dict()
    for f in FEATURES:
        if online[f][0] is None:
            raise RuntimeError(f"Missing online feature: {f}")
    entities = pd.DataFrame({"customer_id": [0, 1], "event_timestamp": [pd.Timestamp(now)] * 2})
    historical = store.get_historical_features(entity_df=entities, features=refs).to_df()
    historical.to_csv(root / "historical.csv", index=False)
    save(root / "online.json", online)
    return online
