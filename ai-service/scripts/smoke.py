"""Opt-in live smoke; requires SEEQL_ACCESS_TOKEN and a public backend problem."""

import argparse
import asyncio
import json
import os
import sys

import httpx


async def main(base, problem_id):
    token = os.environ.get("SEEQL_ACCESS_TOKEN")
    if not token:
        raise SystemExit("Set SEEQL_ACCESS_TOKEN to a valid backend access token.")
    async with httpx.AsyncClient(
        base_url=base,
        headers={"Authorization": "Bearer " + token},
        timeout=240,
        trust_env=False,
    ) as client:
        (await client.get("/health/ready")).raise_for_status()
        conv = await client.post(
            "/api/conversations",
            json={"problem_id": problem_id, "title": "Live provider smoke"},
        )
        conv.raise_for_status()
        cid = conv.json()["id"]
        print("Conversation:", cid)
        body = {
            "conversation_id": cid,
            "problem_id": problem_id,
            "mode": "CHAT",
            "message": "Hãy gọi get_problem cho bài hiện tại, sau đó gợi ý một bước nhỏ để bắt đầu. Không đưa đáp án.",
        }
        events = []
        async with client.stream("POST", "/api/chat/stream", json=body) as response:
            response.raise_for_status()
            async for line in response.aiter_lines():
                if line.startswith("event: "):
                    events.append(line[7:])
                    print(line)
                elif line.startswith("data: "):
                    value = json.loads(line[6:])
                    if "content" in value:
                        print(value["content"], end="", flush=True)
                    if "code" in value:
                        print(value)
        if "done" not in events or "error" in events or "tool_result" not in events:
            raise SystemExit("FAIL: expected tool_result and done without error")
        response = await client.get("/api/conversations/" + cid)
        response.raise_for_status()
        turn = response.json()["turns"][-1]
        print(
            "\nPASS:",
            turn["status"],
            len(turn["llm_calls"]),
            "LLM calls,",
            len(turn["tools"]),
            "tools",
        )


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    parser = argparse.ArgumentParser()
    parser.add_argument("--base-url", default="http://127.0.0.1:8000")
    parser.add_argument("--problem-id", required=True)
    args = parser.parse_args()
    asyncio.run(main(args.base_url, args.problem_id))
