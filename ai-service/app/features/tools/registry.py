import asyncio
import json
from pathlib import Path
from urllib.parse import quote
import httpx
from pydantic import ValidationError
from app.features.tools.schemas import TOOLS
from app.features.tools.mock_tools import execute_mock


class ToolRegistry:
    def __init__(self, fixtures_path, backend_base_url="http://localhost:8080"):
        self.backend_base_url = backend_base_url.rstrip("/")
        self.backend_http = None
        problems = json.loads(Path(fixtures_path).read_text(encoding="utf-8"))
        # Explicit allowlist: unexpected fixture keys never flow to the model.
        self.problems = {p["id"]:{k:p[k] for k in ("id","title","statement","schema","public_samples")} for p in problems}

    def list(self):
        return [{"id":p["id"],"title":p["title"],"statement":p["statement"]} for p in self.problems.values()]

    async def execute(self, name, raw, problem_id):
        if name == "get_problem":
            try:
                args = TOOLS[name][0].model_validate_json(raw)
            except (ValidationError, ValueError):
                return {"ok":False,"mock":False,"error":{"code":"invalid_arguments","message":"Arguments không đúng schema của tool."}}
            if args.problem_id != problem_id:
                return {"ok":False,"mock":False,"error":{"code":"problem_mismatch","message":"Tool chỉ được truy cập bài hiện tại."}}
            if self.backend_http is None:
                return {"ok":False,"mock":False,"error":{"code":"backend_unavailable","message":"Chưa kết nối được backend SeeQL."}}
            try:
                url = f"{self.backend_base_url}/api/v1/problems/slug/{quote(problem_id, safe='')}"
                response = await self.backend_http.get(url)
                if response.status_code == 404:
                    return {"ok":False,"mock":False,"error":{"code":"problem_not_found","message":"Không tìm thấy bài công khai trên SeeQL."}}
                response.raise_for_status()
                payload = response.json()
                problem = payload.get("data") if isinstance(payload, dict) else None
                if not isinstance(problem, dict):
                    raise ValueError("Unexpected backend response")
                # Allowlist public fields. Never forward sample tests or internal fields to the model.
                data = {key:problem[key] for key in ("id","title","slug","content","questionType","difficulty","currentDialect","schema","supportedDialects") if key in problem}
                return {"ok":True,"mock":False,"source":"seeql_backend","data":data}
            except (httpx.HTTPError, ValueError, json.JSONDecodeError):
                return {"ok":False,"mock":False,"error":{"code":"backend_error","message":"Backend SeeQL chưa trả được dữ liệu bài tập."}}
        result = {"ok":False,"mock":True,"warnings":["Kết quả mô phỏng; không thực thi SQL thật."]}
        if name not in TOOLS:
            return {**result,"error":{"code":"unknown_tool","message":"Tool không được phép."}}
        try:
            args = TOOLS[name][0].model_validate_json(raw)
        except (ValidationError, ValueError):
            return {**result,"error":{"code":"invalid_arguments","message":"Arguments không đúng schema của tool."}}
        if args.problem_id != problem_id or args.problem_id not in self.problems:
            return {**result,"error":{"code":"problem_mismatch","message":"Tool chỉ được truy cập bài hiện tại."}}
        await asyncio.sleep(0)  # cancellation point; replace with real async adapter later
        data = execute_mock(name, args, self.problems[problem_id])
        return {**result,"ok":True,"data":data}
