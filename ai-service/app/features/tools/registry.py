import asyncio
import json
from pathlib import Path
from urllib.parse import quote
import httpx
from pydantic import ValidationError
from app.features.tools.schemas import TOOLS
from app.features.tools.mock_tools import execute_mock


class ToolRegistry:
    def __init__(self, fixtures_path, backend_base_url="http://localhost:8080", ai_service_api_key=None,
                 judge_timeout_seconds=50):
        self.backend_base_url = backend_base_url.rstrip("/")
        self.ai_service_api_key = ai_service_api_key
        self.judge_timeout_seconds = judge_timeout_seconds
        self.backend_http = None
        problems = json.loads(Path(fixtures_path).read_text(encoding="utf-8"))
        # Explicit allowlist: unexpected fixture keys never flow to the model.
        self.problems = {p["id"]:{k:p[k] for k in ("id","title","statement","schema","public_samples")} for p in problems}

    def list(self):
        return [{"id":p["id"],"title":p["title"],"statement":p["statement"]} for p in self.problems.values()]

    async def execute(self, name, raw, problem_id):
        if name == "run_sql_preview":
            return await self._run_sql(raw, problem_id)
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
        result = {"ok":False,"mock":True,"warnings":["Tool mô phỏng; không thực thi SQL thật."]}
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

    async def _run_sql(self, raw, problem_id):
        try:
            args = TOOLS["run_sql_preview"][0].model_validate_json(raw)
        except (ValidationError, ValueError):
            return {"ok":False,"mock":False,"error":{"code":"invalid_arguments","message":"Arguments không đúng schema của tool."}}
        if args.problem_id != problem_id:
            return {"ok":False,"mock":False,"error":{"code":"problem_mismatch","message":"Tool chỉ được chạy SQL của bài hiện tại."}}
        if self.backend_http is None or self.ai_service_api_key is None \
                or not self.ai_service_api_key.get_secret_value():
            return {"ok":False,"mock":False,"error":{"code":"judge_unavailable","message":"Chưa cấu hình kết nối judge backend."}}
        try:
            problem_url = f"{self.backend_base_url}/api/v1/problems/slug/{quote(problem_id, safe='')}"
            problem_response = await self.backend_http.get(problem_url)
            problem_response.raise_for_status()
            payload = problem_response.json()
            problem = payload.get("data") if isinstance(payload, dict) else None
            if not isinstance(problem, dict) or not isinstance(problem.get("id"), int):
                raise ValueError("Unexpected problem response")
            dialect = problem.get("currentDialect")
            if dialect not in ("MYSQL", "MSSQL"):
                return {"ok":False,"mock":False,"error":{"code":"unsupported_dialect","message":"Bài chưa có dialect chạy được."}}
            response = await self.backend_http.post(
                f"{self.backend_base_url}/api/internal/ai/sql-runs",
                headers={"X-AI-Service-Key": self.ai_service_api_key.get_secret_value()},
                json={"problemId":problem["id"],"sql":args.sql,"dialect":dialect},
                timeout=self.judge_timeout_seconds,
            )
            response.raise_for_status()
            result = response.json()
            return {"ok":True,"mock":False,"source":"seeql_judge","data":result}
        except httpx.TimeoutException:
            return {"ok":False,"mock":False,"error":{"code":"judge_timeout","message":"Judge chạy quá thời gian chờ."}}
        except httpx.HTTPStatusError as exc:
            status = exc.response.status_code
            code = "judge_unavailable" if status >= 500 else "judge_rejected"
            return {"ok":False,"mock":False,"error":{"code":code,"message":"Backend judge không xử lý được SQL."}}
        except (httpx.HTTPError, ValueError, json.JSONDecodeError):
            return {"ok":False,"mock":False,"error":{"code":"backend_error","message":"Không lấy được kết quả từ SeeQL judge."}}
