import argparse
import json
import os
from pathlib import Path

from .core import Config, Lab, ROOT, ReleaseError
from .server import create_server


def main():
    parser = argparse.ArgumentParser(description="Local LLMOps inference and release lab")
    parser.add_argument("--db", type=Path, default=ROOT / ".runtime/lab.sqlite3")
    parser.add_argument("--provider", choices=["demo", "ollama"], default=os.getenv("LLMOPS_PROVIDER", "demo"))
    parser.add_argument("--model", default=os.getenv("LLMOPS_MODEL", "llama3.2:3b"))
    parser.add_argument("--ollama-url", default=os.getenv("OLLAMA_URL", "http://127.0.0.1:11434"))
    sub = parser.add_subparsers(dest="command", required=True)
    serve = sub.add_parser("serve")
    serve.add_argument("--port", type=int, default=8088)
    ask = sub.add_parser("ask")
    ask.add_argument("question")
    evaluate = sub.add_parser("evaluate")
    evaluate.add_argument("--version", choices=["v1", "v2"], default="v2")
    evaluate.add_argument("--max-latency-ms", type=float, default=60000)
    promote = sub.add_parser("promote")
    promote.add_argument("evaluation_id")
    sub.add_parser("rollback")
    sub.add_parser("status")
    args = parser.parse_args()
    lab = Lab(Config(db=args.db, provider=args.provider, model=args.model, ollama_url=args.ollama_url))
    try:
        if args.command == "serve":
            server = create_server(lab, args.port)
            print(f"LLMOps API: http://127.0.0.1:{server.server_port} ({args.provider})", flush=True)
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                pass
            finally:
                server.server_close()
            return
        if args.command == "ask":
            result = lab.ask(args.question)
        elif args.command == "evaluate":
            result = lab.evaluate(args.version, json.loads((ROOT / "data/eval.json").read_text()), args.max_latency_ms)
        elif args.command == "promote":
            result = lab.promote(args.evaluation_id)
        elif args.command == "rollback":
            result = lab.rollback()
        else:
            result = {"active": lab.active(), "provider": args.provider, "database": str(args.db)}
        print(json.dumps(result, indent=2))
        if args.command == "evaluate" and not result["passed"]:
            raise SystemExit(1)
    except (ReleaseError, ValueError) as exc:
        parser.exit(2, f"error: {exc}\n")


if __name__ == "__main__":
    main()
