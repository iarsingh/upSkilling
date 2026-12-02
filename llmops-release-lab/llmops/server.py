"""Loopback-only HTTP API; release mutations are restricted to the local CLI."""
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from .core import Busy, ProviderError


def create_server(lab, port=8088):
    static = Path(__file__).parent / "static"
    assets = {
        "/assets/style.css": ("style.css", "text/css; charset=utf-8"),
        "/assets/app.js": ("app.js", "text/javascript; charset=utf-8"),
    }

    class Handler(BaseHTTPRequestHandler):
        def setup(self):
            super().setup()
            self.connection.settimeout(5)

        def log_message(self, *_):
            pass  # Prompts and request bodies never enter HTTP access logs.

        def reply(self, status, payload, content_type="application/json"):
            body = (json.dumps(payload) if content_type == "application/json" else payload).encode()
            self.send_response(status)
            self.send_header("Content-Type", content_type)
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
            if status == 405:
                self.send_header("Allow", "POST")
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            path = urlsplit(self.path).path
            if path in ("/", "/ui", "/ui/", "/dashboard", "/dashboard/"):
                self.reply(200, (static / "index.html").read_text(encoding="utf-8"), "text/html; charset=utf-8")
            elif path in assets:
                filename, content_type = assets[path]
                self.reply(200, (static / filename).read_text(encoding="utf-8"), content_type)
            elif path == "/api":
                self.reply(200, {
                    "service": "LLMOps Release Lab",
                    "provider": lab.config.provider,
                    "active_prompt": lab.active(),
                    "endpoints": {
                        "health": "GET /health",
                        "metrics": "GET /metrics",
                        "ask": "POST /v1/ask",
                        "playground": "GET /",
                    },
                    "example_request": {
                        "method": "POST", "path": "/v1/ask",
                        "body": {"question": "How do I handle model memory pressure?"},
                    },
                })
            elif path == "/v1/ask":
                self.reply(405, {"error": "Use POST /v1/ask with a JSON body containing question"})
            elif path == "/health":
                self.reply(200, {"status": "alive", "provider": lab.config.provider, "active_prompt": lab.active(),
                                 "model": lab.config.model if lab.config.provider == "ollama" else "deterministic-extractive"})
            elif path == "/metrics":
                self.reply(200, lab.metrics(), "text/plain; version=0.0.4")
            else:
                self.reply(404, {"error": "not found"})

        def do_POST(self):
            if self.path != "/v1/ask":
                return self.reply(404, {"error": "not found"})
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if not 0 < length <= 16384:
                    return self.reply(413, {"error": "body must contain 1–16384 bytes"})
                payload = json.loads(self.rfile.read(length))
                if not isinstance(payload, dict):
                    raise ValueError("JSON object required")
                self.reply(200, lab.ask(payload.get("question")))
            except (ValueError, UnicodeError) as exc:
                self.reply(400, {"error": str(exc)})
            except Busy as exc:
                self.reply(429, {"error": str(exc)})
            except ProviderError as exc:
                self.reply(502, {"error": str(exc)})
            except TimeoutError:
                self.reply(408, {"error": "request read timed out"})
            except Exception:
                self.reply(500, {"error": "internal error"})

    return ThreadingHTTPServer(("127.0.0.1", port), Handler)
