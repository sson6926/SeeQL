import httpx
from app.infrastructure.llm.stream_parser import ProviderError, decode_chunk, parse_sse


class LLMClient:
    def __init__(self, settings, http):
        self.settings, self.http = settings, http

    async def stream(self, messages, tools):
        s = self.settings
        payload = {"model":s.llm_model,"messages":messages,"stream":True,"tools":tools,"tool_choice":"auto",
                   s.llm_token_parameter:s.llm_max_output_tokens}
        if s.llm_include_usage:
            payload["stream_options"] = {"include_usage":True}
        headers = {"Authorization":f"Bearer {s.llm_api_key.get_secret_value()}","Accept":"text/event-stream"}
        try:
            async with self.http.stream("POST", s.llm_base_url + "/chat/completions", json=payload, headers=headers,
                                        timeout=httpx.Timeout(s.llm_timeout_seconds, connect=10)) as response:
                if response.status_code != 200:
                    code = {401:"provider_auth",403:"provider_auth",429:"provider_rate_limit"}.get(response.status_code,"provider_http")
                    raise ProviderError(code, f"Provider trả HTTP {response.status_code}. Kiểm tra cấu hình hoặc hạn mức.")
                if "text/event-stream" not in response.headers.get("content-type", ""):
                    raise ProviderError()
                finished = False
                async for raw in parse_sse(response.aiter_lines()):
                    if raw.strip() == "[DONE]":
                        return
                    chunk = decode_chunk(raw)
                    for choice in chunk.get("choices", []):
                        if choice.get("finish_reason") in ("stop", "length", "tool_calls", "content_filter"):
                            finished = True
                    yield chunk
                if finished and not s.llm_require_done:
                    return
                raise ProviderError("provider_truncated", "Provider đóng stream trước [DONE].")
        except httpx.TimeoutException as exc:
            raise ProviderError("provider_timeout", "Hết thời gian chờ provider.") from exc
        except httpx.HTTPError as exc:
            raise ProviderError("provider_connection", "Không kết nối được provider.") from exc
