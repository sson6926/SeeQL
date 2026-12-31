FROM python:3.13-slim
WORKDIR /app
RUN pip install --no-cache-dir fastapi==0.115.12 uvicorn==0.34.2 websockets==15.0.1 redis==5.2.1 httpx==0.28.1
COPY *.py *.json ./
COPY drivers ./drivers
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
USER 10001
CMD ["uvicorn","api:app","--host","0.0.0.0","--port","8000","--ws-max-size","1048576"]
