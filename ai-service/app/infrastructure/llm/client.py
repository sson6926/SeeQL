import httpx
import openai

from app.infrastructure.llm.types import (
    Finished,
    ProviderError,
    TextDelta,
    ToolCall,
    Usage,
)


def _map_api_error(exc: openai.OpenAIError) -> ProviderError:
    if isinstance(exc, openai.APITimeoutError):
        return ProviderError("provider_timeout", "Hết thời gian chờ provider.")
    if isinstance(exc, openai.APIConnectionError):
        return ProviderError("provider_connection", "Không kết nối được provider.")
    if isinstance(exc, (openai.AuthenticationError, openai.PermissionDeniedError)):
        return ProviderError(
            "provider_auth",
            f"Provider trả HTTP {exc.status_code}. Kiểm tra cấu hình hoặc hạn mức.",
        )
    if isinstance(exc, openai.RateLimitError):
        return ProviderError(
            "provider_rate_limit",
            f"Provider trả HTTP {exc.status_code}. Kiểm tra cấu hình hoặc hạn mức.",
        )
    if isinstance(exc, openai.APIStatusError):
        return ProviderError(
            "provider_http",
            f"Provider trả HTTP {exc.status_code}. Kiểm tra cấu hình hoặc hạn mức.",
        )
    return ProviderError()


class LLMClient:
    def __init__(self, settings, http):
        self.settings = settings
        self.http = http

    def is_configured(self) -> bool:
        return self.settings.configured()

    def _resolve_config(self, model_config=None) -> tuple[str, str, str, str, bool]:
        s = self.settings
        if model_config is not None:
            return (
                model_config["model_id"],
                model_config["base_url"],
                model_config["api_key"],
                model_config["token_parameter"],
                model_config["include_usage"],
            )
        return (
            s.llm_model,
            s.llm_base_url,
            s.llm_api_key.get_secret_value(),
            s.llm_token_parameter,
            s.llm_include_usage,
        )

    def _sdk(self, base_url: str, api_key: str) -> openai.AsyncOpenAI:
        return openai.AsyncOpenAI(
            api_key=api_key,
            base_url=base_url,
            http_client=self.http,
            max_retries=0,
            timeout=httpx.Timeout(self.settings.llm_timeout_seconds, connect=10),
        )

    async def stream(self, messages, tools, model_config=None):
        model, base_url, api_key, token_parameter, include_usage = (
            self._resolve_config(model_config)
        )
        kwargs = {
            "model": model,
            "messages": messages,
            "stream": True,
            token_parameter: self.settings.llm_max_output_tokens,
        }
        if tools:
            kwargs.update(tools=tools, tool_choice="auto")
        if include_usage:
            kwargs["stream_options"] = {"include_usage": True}

        tool_acc: dict[int, list[str]] = {}
        finish_reason: str | None = None
        usage: Usage | None = None

        try:
            response = await self._sdk(base_url, api_key).chat.completions.create(
                **kwargs
            )
            async for chunk in response:
                if chunk.usage is not None:
                    usage = Usage(
                        chunk.usage.prompt_tokens or 0,
                        chunk.usage.completion_tokens or 0,
                        chunk.usage.total_tokens or 0,
                    )
                if not chunk.choices:
                    continue
                choice = chunk.choices[0]
                delta = choice.delta
                if delta and delta.content:
                    yield TextDelta(delta.content)
                if delta and delta.tool_calls:
                    for tc in delta.tool_calls:
                        entry = tool_acc.setdefault(tc.index, ["", "", ""])
                        if tc.id:
                            entry[0] = tc.id
                        if tc.function and tc.function.name:
                            entry[1] = tc.function.name
                        if tc.function and tc.function.arguments:
                            entry[2] += tc.function.arguments
                if choice.finish_reason:
                    finish_reason = choice.finish_reason
        except openai.OpenAIError as exc:
            raise _map_api_error(exc) from exc
        except httpx.TimeoutException as exc:
            raise ProviderError(
                "provider_timeout", "Hết thời gian chờ provider."
            ) from exc
        except httpx.HTTPError as exc:
            raise ProviderError(
                "provider_connection", "Không kết nối được provider."
            ) from exc

        if finish_reason is None:
            raise ProviderError(
                "provider_truncated", "Provider đóng stream trước khi hoàn tất."
            )
        if finish_reason == "tool_calls" and not tool_acc:
            raise ProviderError()
        for index in sorted(tool_acc):
            tc_id, name, arguments = tool_acc[index]
            if not tc_id or not name:
                raise ProviderError()
            yield ToolCall(tc_id, name, arguments)
        yield Finished(finish_reason)
        if usage is not None:
            yield usage

    async def complete(self, messages, *, response_format=None, model_config=None) -> str:
        model, base_url, api_key, token_parameter, _ = self._resolve_config(
            model_config
        )
        kwargs = {
            "model": model,
            "messages": messages,
            "stream": False,
            token_parameter: self.settings.llm_max_output_tokens,
        }
        if response_format is not None:
            kwargs["response_format"] = response_format

        sdk = self._sdk(base_url, api_key)
        try:
            try:
                response = await sdk.chat.completions.create(**kwargs)
            except openai.BadRequestError:
                if (
                    response_format is not None
                    and response_format.get("type") == "json_schema"
                ):
                    kwargs["response_format"] = {"type": "json_object"}
                    response = await sdk.chat.completions.create(**kwargs)
                else:
                    raise
        except openai.OpenAIError as exc:
            raise _map_api_error(exc) from exc

        try:
            content = response.choices[0].message.content
            if not isinstance(content, str):
                raise ValueError()
            return content
        except (ValueError, IndexError, AttributeError) as exc:
            raise ProviderError() from exc
