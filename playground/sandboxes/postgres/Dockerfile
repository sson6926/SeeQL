FROM postgres:16-alpine

RUN apk add --no-cache python3 py3-psycopg \
    && addgroup -g 10001 -S playground \
    && adduser -u 10001 -G playground -S -D -H playground

WORKDIR /app
ENV TMPDIR=/workspace
COPY executor.py *.sql ./

USER 10001:10001
ENTRYPOINT ["python3", "-IB", "executor.py"]
