import json
import tempfile
import threading
import time
import unittest
import urllib.error
import urllib.request
from pathlib import Path
from unittest.mock import patch

from llmops.core import Busy, Config, Lab, PROMPTS, ProviderError, ROOT, ReleaseError
from llmops.server import create_server


class LabTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.config = Config(db=Path(self.tmp.name) / "lab.db", concurrency=1)
        self.lab = Lab(self.config)
        self.cases = json.loads((ROOT / "data/eval.json").read_text())

    def evaluate(self):
        return self.lab.evaluate("v2", self.cases)

    def test_retrieval_and_citations(self):
        result = self.lab.ask("How do I handle model memory pressure?")
        self.assertEqual(result["sources"][0]["id"], "memory")
        self.assertIn("[memory]", result["answer"])

    def test_unknown_question_abstains(self):
        result = self.lab.ask("Who won the football world cup?")
        self.assertEqual(result["sources"], [])
        self.assertIn("Insufficient evidence", result["answer"])

    def test_invalid_inputs(self):
        for value in [None, 1, "", "  ", "a" * 2001]:
            with self.subTest(value=str(value)[:20]), self.assertRaises(ValueError):
                self.lab.ask(value)
        with self.assertRaises(ValueError):
            self.lab.ask("hello", "v9")

    def test_evaluation_promote_persist_rollback(self):
        report = self.evaluate()
        self.assertTrue(report["passed"], report)
        self.assertEqual(report["score"], 1)
        self.assertEqual(self.lab.promote(report["id"])["active"], "v2")
        self.assertEqual(Lab(self.config).active(), "v2")
        self.assertEqual(self.lab.rollback()["active"], "v1")
        with self.assertRaises(ReleaseError):
            self.lab.rollback()
        with self.lab.connect() as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM releases").fetchone()[0], 2)

    def test_missing_and_failed_evidence_rejected(self):
        with self.assertRaises(ReleaseError):
            self.lab.promote("missing")
        cases = [{"question": "deployment failures", "source": "nonexistent", "keywords": ["wrong"]}]
        report = self.lab.evaluate("v2", cases)
        self.assertFalse(report["passed"])
        with self.assertRaises(ReleaseError):
            self.lab.promote(report["id"])
        self.assertEqual(self.lab.active(), "v1")

    def test_noncanonical_dataset_rejected(self):
        report = self.lab.evaluate("v2", self.cases[:1])
        self.assertTrue(report["passed"])
        with self.assertRaises(ReleaseError):
            self.lab.promote(report["id"])

    def test_changed_prompt_rejects_stale_evidence(self):
        report = self.evaluate()
        with patch.dict(PROMPTS, {"v2": "changed prompt"}):
            with self.assertRaises(ReleaseError):
                self.lab.promote(report["id"])

    def test_expired_evidence_rejected(self):
        report = self.evaluate()
        with self.lab.connect() as db:
            db.execute("UPDATE evaluations SET created=?", (time.time() - 90000,))
        with self.assertRaises(ReleaseError):
            self.lab.promote(report["id"])

    def test_model_configuration_change_rejected(self):
        report = self.evaluate()
        other = Lab(Config(db=self.config.db, model="different-model"))
        with self.assertRaises(ReleaseError):
            other.promote(report["id"])

    def test_changed_corpus_rejects_evidence(self):
        report = self.evaluate()
        other = Lab(self.config, knowledge=[{"id": "new", "text": "changed knowledge"}])
        with self.assertRaises(ReleaseError):
            other.promote(report["id"])

    def test_concurrent_promotions_have_one_atomic_winner(self):
        report = self.evaluate()
        peers = [Lab(self.config), Lab(self.config)]
        outcomes = []
        barrier = threading.Barrier(2)

        def promote(peer):
            barrier.wait(timeout=5)
            try:
                peer.promote(report["id"])
                outcomes.append("promoted")
            except ReleaseError:
                outcomes.append("rejected")

        workers = [threading.Thread(target=promote, args=(peer,)) for peer in peers]
        for worker in workers:
            worker.start()
        for worker in workers:
            worker.join(timeout=10)
        self.assertCountEqual(outcomes, ["promoted", "rejected"])
        with self.lab.connect() as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM releases").fetchone()[0], 1)
        self.assertEqual(self.lab.active(), "v2")

    def test_trace_has_metadata_without_prompt(self):
        self.lab.ask("memory pressure secret-token-123")
        with self.lab.connect() as db:
            columns = [r[1] for r in db.execute("PRAGMA table_info(traces)")]
            row = db.execute("SELECT * FROM traces").fetchone()
        self.assertNotIn("question", columns)
        self.assertNotIn("secret-token-123", str(row))
        self.assertIn("llmops_requests_total 1", self.lab.metrics())

    def test_concurrency_limit(self):
        self.lab.slots.acquire()
        try:
            with self.assertRaises(Busy):
                self.lab.ask("deployment failures")
        finally:
            self.lab.slots.release()
        self.assertIn("answer", self.lab.ask("deployment failures"))

    def test_provider_failure_traced_and_slot_released(self):
        with patch.object(self.lab, "generate", side_effect=ProviderError("offline")):
            with self.assertRaises(ProviderError):
                self.lab.ask("memory pressure")
        self.assertIn("llmops_errors_total 1", self.lab.metrics())
        self.assertIn("answer", self.lab.ask("memory pressure"))

    def test_latency_gate_and_invalid_budget(self):
        report = self.lab.evaluate("v2", self.cases, max_latency_ms=0.000001)
        self.assertFalse(report["passed"])
        for budget in [0, -1, float("nan"), float("inf")]:
            with self.assertRaises(ValueError):
                self.lab.evaluate("v2", self.cases, budget)

    def test_ollama_transport_contract(self):
        lab = Lab(Config(db=self.config.db, provider="ollama"))
        response = unittest.mock.MagicMock()
        response.__enter__.return_value.read.return_value = b'{"message":{"content":"Use a quantized model [memory]"}}'
        with patch("urllib.request.urlopen", return_value=response) as transport:
            result = lab.ask("memory pressure")
        request = transport.call_args.args[0]
        body = json.loads(request.data)
        self.assertEqual(body["options"]["temperature"], 0)
        self.assertEqual(body["messages"][0]["role"], "system")
        self.assertIn("quantized", result["answer"])

    def test_ollama_unavailable_does_not_silently_fallback(self):
        lab = Lab(Config(db=self.config.db, provider="ollama"))
        with patch("urllib.request.urlopen", side_effect=urllib.error.URLError("offline")):
            with self.assertRaises(ProviderError):
                lab.ask("memory pressure")


class HttpTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.lab = Lab(Config(db=Path(self.tmp.name) / "http.db"))
        self.server = create_server(self.lab, 0)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()
        self.base = f"http://127.0.0.1:{self.server.server_port}"

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join()
        self.tmp.cleanup()

    def request(self, path, payload=None):
        req = urllib.request.Request(self.base + path, data=payload,
                                     headers={"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=5) as response:
                return response.status, response.read().decode()
        except urllib.error.HTTPError as exc:
            return exc.code, exc.read().decode()

    def test_http_health_inference_metrics(self):
        self.assertEqual(self.request("/health")[0], 200)
        status, body = self.request("/v1/ask", b'{"question":"deployment failures"}')
        self.assertEqual(status, 200)
        self.assertIn("trace_id", json.loads(body))
        self.assertIn("llmops_requests_total 1", self.request("/metrics")[1])

    def test_http_api_explains_available_routes(self):
        status, body = self.request("/api")
        self.assertEqual(status, 200)
        info = json.loads(body)
        self.assertEqual(info["service"], "LLMOps Release Lab")
        self.assertEqual(info["endpoints"]["ask"], "POST /v1/ask")
        example = info["example_request"]
        self.assertEqual(self.request(example["path"], json.dumps(example["body"]).encode())[0], 200)
        status, body = self.request("/v1/ask")
        self.assertEqual(status, 405)
        self.assertIn("POST", json.loads(body)["error"])

    def test_browser_ui_and_assets_are_served(self):
        for path in ["/", "/ui", "/ui/", "/dashboard", "/dashboard/", "/?demo=1"]:
            with self.subTest(path=path):
                status, body = self.request(path)
                self.assertEqual(status, 200)
                self.assertIn('id="ask-form"', body)
        for path, content_type in [("/assets/style.css", "text/css"), ("/assets/app.js", "text/javascript")]:
            with urllib.request.urlopen(self.base + path) as response:
                self.assertEqual(response.status, 200)
                self.assertTrue(response.headers["Content-Type"].startswith(content_type))
                self.assertEqual(response.headers["X-Content-Type-Options"], "nosniff")
        self.assertEqual(self.request("/assets/../core.py")[0], 404)

    def test_http_validation(self):
        for payload in [b"{", b"[]", b'{"question":null}', b'{"question":""}']:
            with self.subTest(payload=payload):
                self.assertEqual(self.request("/v1/ask", payload)[0], 400)
        self.assertEqual(self.request("/v1/ask", b"x" * 16385)[0], 413)
        self.assertEqual(self.request("/missing")[0], 404)
        self.assertEqual(self.request("/promote", b"{}")[0], 404)

    def test_http_busy_and_provider_error(self):
        for error, expected in [(Busy("full"), 429), (ProviderError("offline"), 502)]:
            with patch.object(self.lab, "ask", side_effect=error):
                self.assertEqual(self.request("/v1/ask", b'{"question":"memory"}')[0], expected)


if __name__ == "__main__":
    unittest.main()
