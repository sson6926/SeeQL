from urllib.parse import quote

import httpx


class BackendError(Exception):
    def __init__(self, code, message, status=503):
        super().__init__(message)
        self.code, self.message, self.status = code, message, status


class SeeQLBackendClient:
    def __init__(self, settings, http):
        self.settings, self.http = settings, http

    async def _request(self, method, path, *, auth=False, **kwargs):
        try:
            response = await self.http.request(
                method,
                self.settings.backend_base_url.rstrip("/") + path,
                follow_redirects=False,
                **kwargs,
            )
        except httpx.TimeoutException as exc:
            raise BackendError("backend_timeout", "Backend quá thời gian.") from exc
        except httpx.HTTPError as exc:
            raise BackendError(
                "backend_unavailable", "Không kết nối được backend."
            ) from exc
        if auth and response.status_code in (401, 403):
            raise BackendError("unauthorized", "Token không hợp lệ.", 401)
        if not auth and response.status_code == 404:
            raise BackendError(
                "problem_not_found", "Bài không tồn tại hoặc không công khai.", 404
            )
        if response.status_code != 200:
            raise BackendError("backend_error", "Backend không hoàn tất yêu cầu.")
        try:
            value = response.json()
            if not isinstance(value, dict):
                raise ValueError()
            return value
        except ValueError as exc:
            raise BackendError(
                "backend_protocol", "Dữ liệu backend không hợp lệ."
            ) from exc

    @staticmethod
    def _data(value):
        data = value.get("data")
        if not isinstance(data, dict):
            raise BackendError("backend_protocol", "Dữ liệu backend không hợp lệ.")
        return data

    async def current_user_info(self, token) -> dict:
        data = self._data(
            await self._request(
                "GET",
                "/api/users/me",
                auth=True,
                headers={"Authorization": f"Bearer {token}"},
                timeout=10,
            )
        )
        uid = data.get("id")
        if type(uid) is not int or uid <= 0:
            raise BackendError("backend_protocol", "Định danh người dùng không hợp lệ.")
        raw_roles = data.get("roles") or []
        roles = [str(r).upper() for r in raw_roles if isinstance(r, str)]
        return {"user_id": str(uid), "roles": roles}

    async def current_user(self, token):
        info = await self.current_user_info(token)
        return info["user_id"]

    async def get_problem(self, slug):
        if slug in (".", ".."):
            raise BackendError("problem_not_found", "Bài không tồn tại.", 404)
        data = self._data(
            await self._request(
                "GET",
                "/api/v1/problems/slug/" + quote(slug, safe=""),
                timeout=10,
            )
        )
        if type(data.get("id")) is not int or data["id"] <= 0:
            raise BackendError("backend_protocol", "Dữ liệu bài không hợp lệ.")
        # Only scalar public fields. Never forward solutions, expected outputs,
        # sample/hidden test cases, author details, or arbitrary nested objects.
        fields = (
            "id",
            "slug",
            "title",
            "content",
            "questionType",
            "difficulty",
            "currentDialect",
            "schema",
            "timeLimit",
        )
        return {
            k: data[k]
            for k in fields
            if k in data
            and (data[k] is None or type(data[k]) in (str, int, float, bool))
        }

    async def run_sql_preview(self, slug, sql):
        key = self.settings.ai_service_api_key.get_secret_value()
        if not key:
            raise BackendError("judge_unconfigured", "Chưa cấu hình SQL preview.")
        problem = await self.get_problem(slug)
        dialect = problem.get("currentDialect")
        if dialect not in ("MYSQL", "MSSQL"):
            raise BackendError("backend_protocol", "Dialect của bài không hợp lệ.")
        result = await self._request(
            "POST",
            "/api/internal/ai/sql-runs",
            headers={"X-AI-Service-Key": key},
            json={"problemId": problem["id"], "sql": sql, "dialect": dialect},
            timeout=self.settings.judge_timeout_seconds,
        )
        if not isinstance(result.get("verdict"), str):
            raise BackendError("backend_protocol", "Kết quả judge không hợp lệ.")
        fields = ("status", "verdict", "executionTimeMs", "passedCount", "totalCount")
        public = {
            k: result[k]
            for k in fields
            if k in result and type(result[k]) in (str, int)
        }
        public["cases"] = []
        cases = result.get("cases")
        if cases is None:
            cases = []
        if not isinstance(cases, list):
            raise BackendError("backend_protocol", "Kết quả judge không hợp lệ.")
        for case in cases:
            if not isinstance(case, dict):
                raise BackendError("backend_protocol", "Kết quả judge không hợp lệ.")
            item = {
                k: case[k]
                for k in ("verdict", "executionTimeMs")
                if k in case and type(case[k]) in (str, int)
            }
            output = case.get("actualOutput")
            if isinstance(output, dict):
                columns, rows = output.get("columns"), output.get("rows")
                if (
                    isinstance(columns, list)
                    and all(isinstance(c, str) for c in columns)
                    and isinstance(rows, list)
                    and all(
                        isinstance(row, list)
                        and all(
                            cell is None or type(cell) in (str, int, float, bool)
                            for cell in row
                        )
                        for row in rows
                    )
                ):
                    item["actualOutput"] = {"columns": columns, "rows": rows}
            public["cases"].append(item)
        return public
