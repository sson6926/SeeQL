import httpx


class BackendError(Exception):
    def __init__(self, code, message, status=503):
        super().__init__(message)
        self.code, self.message, self.status = code, message, status


class SeeQLBackendClient:
    def __init__(self, settings, http):
        self.settings = settings
        self.http = http

    async def request(self, method: str, path: str, *, auth: bool = False, **kwargs):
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

    async def get(self, path: str, *, auth: bool = False, **kwargs):
        return await self.request("GET", path, auth=auth, **kwargs)

    async def post(self, path: str, *, auth: bool = False, **kwargs):
        return await self.request("POST", path, auth=auth, **kwargs)

    @staticmethod
    def extract_data(value: dict) -> dict:
        data = value.get("data")
        if not isinstance(data, dict):
            raise BackendError("backend_protocol", "Dữ liệu backend không hợp lệ.")
        return data
