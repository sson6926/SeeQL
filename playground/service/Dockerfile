FROM python:3.13-slim
WORKDIR /app
RUN useradd --no-create-home --uid 10001 playground \
    && pip install --no-cache-dir \
    fastapi==0.115.12 \
    uvicorn==0.34.2 \
    websockets==15.0.1 \
    redis==5.2.1 \
    httpx==0.28.1 \
    pymysql==1.1.1 \
    cryptography==44.0.2 \
    minio==7.2.15 \
    python-multipart==0.0.20
COPY api.py broker.py ./
COPY config ./config
COPY core ./core
COPY drivers ./drivers
COPY features ./features
COPY infrastructure ./infrastructure
COPY migrations ./migrations
COPY runtime ./runtime
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
USER 10001
CMD ["uvicorn","api:app","--host","0.0.0.0","--port","8000","--ws-max-size","1048576","--ws-ping-interval","25","--ws-ping-timeout","10"]
