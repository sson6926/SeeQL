#!/usr/bin/env python3
"""
Script to fetch the latest OpenAPI/Swagger documentation from SeeQL Backend
and update docs/api/seeql-backend-api.json (and docs/seeql-backend-api.json).

Usage:
    python docs/api/fetch_api_docs.py
    python docs/api/fetch_api_docs.py --url http://localhost:8080/api-docs
"""

import argparse
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

DEFAULT_DOCS_URL = os.getenv("API_DOCS_URL", "http://localhost:8080/api-docs")

def get_project_root() -> Path:
    current = Path(__file__).resolve()
    for parent in [current] + list(current.parents):
        if (parent / "backend").is_dir() and (parent / "docs").is_dir():
            return parent
    return current.parent.parent


def fetch_api_docs(url: str, timeout: int = 10) -> dict:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "SeeQL-ApiDocFetcher/1.0",
            "Accept": "application/json"
        }
    )
    with urllib.request.urlopen(req, timeout=timeout) as response:
        if response.status != 200:
            raise RuntimeError(f"HTTP error {response.status}: {response.reason}")
        data = response.read().decode("utf-8")
        return json.loads(data)


def save_docs(api_data: dict, target_paths: list[Path]) -> None:
    formatted_json = json.dumps(api_data, indent=2, ensure_ascii=False) + "\n"
    for path in target_paths:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(formatted_json, encoding="utf-8")
        print(f"[OK] Saved API documentation to: {path}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch latest OpenAPI documentation from SeeQL backend.")
    parser.add_argument(
        "--url",
        default=DEFAULT_DOCS_URL,
        help=f"URL of the OpenAPI JSON endpoint (default: {DEFAULT_DOCS_URL})"
    )
    parser.add_argument(
        "--timeout",
        type=int,
        default=10,
        help="Request timeout in seconds (default: 10)"
    )
    args = parser.parse_args()

    project_root = get_project_root()
    target_files = [
        project_root / "docs" / "api" / "seeql-backend-api.json",
        project_root / "docs" / "seeql-backend-api.json"
    ]

    print(f"Fetching API documentation from: {args.url}")
    try:
        api_data = fetch_api_docs(args.url, timeout=args.timeout)
    except urllib.error.URLError as err:
        print(f"[ERROR] Could not connect to {args.url}: {err.reason}", file=sys.stderr)
        print("Please make sure the SeeQL backend server is running on port 8080.", file=sys.stderr)
        return 1
    except Exception as err:
        print(f"[ERROR] Failed to fetch or parse API docs: {err}", file=sys.stderr)
        return 1

    paths_count = len(api_data.get("paths", {}))
    schemas_count = len(api_data.get("components", {}).get("schemas", {}))
    openapi_version = api_data.get("openapi", "unknown")

    print(f"Successfully fetched OpenAPI {openapi_version} spec:")
    print(f"  - Endpoints (paths): {paths_count}")
    print(f"  - Schemas (models): {schemas_count}")

    save_docs(api_data, target_files)
    print("Done!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
