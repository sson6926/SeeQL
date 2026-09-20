FROM python:3.13-slim AS builder

WORKDIR /build
COPY pyproject.toml ./
COPY src ./src
RUN pip install --no-cache-dir --prefix=/install .

FROM python:3.13-slim
RUN useradd --create-home --uid 10001 judge
COPY --from=builder /install /usr/local
USER judge
WORKDIR /app
ENTRYPOINT ["python", "-m", "seeql_judge"]

