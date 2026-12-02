FROM python:3.12-slim
WORKDIR /app
COPY pyproject.toml ./
COPY constraints.txt ./
COPY app ./app
COPY fixtures ./fixtures
COPY migrations ./migrations
RUN pip install --no-cache-dir -c constraints.txt . && useradd --create-home appuser && mkdir -p /app/data && chown appuser:appuser /app/data
USER appuser
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "1"]
