import httpx

from app.infrastructure.llm.stream_parser import StreamDecoder, decode_chunk, parse_sse
from app.infrastructure.llm.types import ProviderError


class LLMClient:
    def __init__(self, settings, http):
        self.settings = settings
        self.http = http

    def is_configured(self) -> bool:
        return self.settings.configured()

    async def stream(self, messages, tools, model_config=None):
        s = self.settings
        if model_config is not None:
            model = model_config["model_id"]
            base_url = model_config["base_url"]
            api_key = model_config["api_key"]
            token_parameter = model_config["token_parameter"]
            include_usage = model_config["include_usage"]
        else:
            model = s.llm_model
            base_url = s.llm_base_url
            api_key = s.llm_api_key.get_secret_value()
            token_parameter = s.llm_token_parameter
            include_usage = s.llm_include_usage

        payload = {
            "model": model,
            "messages": messages,
            "stream": True,
            token_parameter: s.llm_max_output_tokens,
        }
        if tools:
            payload.update(tools=tools, tool_choice="auto")
        if include_usage:
            payload["stream_options"] = {"include_usage": True}
        headers = {
            "Authorization": f"Bearer {api_key}",
            "Accept": "text/event-stream",
        }
        decoder, done = StreamDecoder(), False
        try:
            async with self.http.stream(
                "POST",
                base_url + "/chat/completions",
                json=payload,
                headers=headers,
                timeout=httpx.Timeout(s.llm_timeout_seconds, connect=10),
            ) as response:
                if response.status_code != 200:
                    code = {
                        401: "provider_auth",
                        403: "provider_auth",
                        429: "provider_rate_limit",
                    }.get(response.status_code, "provider_http")
                    raise ProviderError(
                        code,
                        f"Provider trả HTTP {response.status_code}. Kiểm tra cấu hình hoặc hạn mức.",
                    )
                if "text/event-stream" not in response.headers.get("content-type", ""):
                    raise ProviderError()
                async for raw in parse_sse(response.aiter_lines()):
                    if raw.strip() == "[DONE]":
                        done = True
                        break
                    for event in decoder.feed(decode_chunk(raw)):
                        yield event
                if not done and s.llm_require_done:
                    raise ProviderError(
                        "provider_truncated", "Provider đóng stream trước [DONE]."
                    )
                for event in decoder.complete():
                    yield event
        except httpx.TimeoutException as exc:
            raise ProviderError(
                "provider_timeout", "Hết thời gian chờ provider."
            ) from exc
        except httpx.HTTPError as exc:
            raise ProviderError(
                "provider_connection", "Không kết nối được provider."
            ) from exc
