"""Generate missing expected outputs for active QUERY dialects through the admin API."""

import argparse
import json
import os
import sys
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import HTTPRedirectHandler, Request, build_opener


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base_url", help="Backend or gateway origin")
    parser.add_argument("--problem-id", type=int, action="append", help="Backfill only these problems")
    parser.add_argument("--include-archived", action="store_true", help="Also backfill ARCHIVED problems")
    args = parser.parse_args()
    token = os.environ.get("SEEQL_ADMIN_TOKEN")
    if not token:
        parser.error("set SEEQL_ADMIN_TOKEN to an admin access token")

    base = args.base_url.rstrip("/") + "/api/v1/admin/problems"
    opener = build_opener(NoRedirect())

    def request(path="", params=None, method="GET"):
        query = "?" + urlencode(params) if params else ""
        req = Request(
            base + path + query, method=method,
            headers={"Authorization": f"Bearer {token}", "Accept": "application/json"},
        )
        with opener.open(req, timeout=70) as response:
            return json.load(response)["data"]

    def problems():
        if args.problem_id:
            for problem_id in args.problem_id:
                problem = request(f"/{problem_id}")
                problem["supportedDialects"] = [
                    info["dialect"] for info in problem["dialects"] if info["isActive"]
                ]
                yield problem
            return
        statuses = [None, "ARCHIVED"] if args.include_archived else [None]
        for status_filter in statuses:
            page = 0
            while True:
                params = {"page": page, "size": 50, "sort": "id,asc"}
                if status_filter is not None:
                    params["status"] = status_filter
                result = request(params=params)
                yield from result["content"]
                page += 1
                if page >= result["totalPages"]:
                    break

    prepared = 0
    failures = 0
    for problem in problems():
        if problem["questionType"] != "QUERY":
            continue
        problem_id = problem["id"]
        for dialect in problem["supportedDialects"]:
            try:
                prepared += request(
                    f"/{problem_id}/expected-outputs/rebuild",
                    {"dialect": dialect, "missingOnly": "true"},
                    method="POST",
                )
            except (URLError, TimeoutError) as error:
                if isinstance(error, HTTPError) and error.code in (401, 403):
                    raise
                print(f"Problem {problem_id} {dialect}: {error}", file=sys.stderr)
                failures += 1

    print(f"Prepared {prepared} test cases. Failed dialects: {failures}.")
    return int(failures > 0)


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (URLError, TimeoutError) as error:
        sys.exit(str(error))
