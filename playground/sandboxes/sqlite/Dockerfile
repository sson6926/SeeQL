FROM python:3.13-slim
WORKDIR /app
COPY executor.py *.sql ./
USER 10001:10001
ENTRYPOINT ["python","-IB","executor.py"]
