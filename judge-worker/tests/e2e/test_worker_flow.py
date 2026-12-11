import io
import json
import os
import threading
import time
from uuid import uuid4

import pika
import pytest
from minio import Minio

from main import build_worker
from settings import Settings

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.skipif(os.getenv("JUDGE_E2E") != "1", reason="set JUDGE_E2E=1"),
]


def upload(client: Minio, bucket: str, key: str, text: str) -> None:
    data = text.encode()
    client.put_object(bucket, key, io.BytesIO(data), len(data), content_type="text/plain")


def wait_for_result(channel: object, queue: str, timeout_seconds: float = 20) -> object:
    deadline = time.monotonic() + timeout_seconds
    while time.monotonic() < deadline:
        method, properties, body = channel.basic_get(queue=queue, auto_ack=False)  # type: ignore[attr-defined]
        if method is not None:
            return method, properties, body
        time.sleep(0.05)
    raise TimeoutError("Timed out waiting for judge result")


def test_worker_processes_run_and_submit_jobs(sandbox_settings: Settings) -> None:
    settings = sandbox_settings.model_copy(update={
        "rabbitmq_url": "amqp://guest:guest@localhost:35672/",
        "rabbitmq_run_queue": f"judge.run.{sandbox_settings.db_engine}",
        "rabbitmq_submit_queue": f"judge.submit.{sandbox_settings.db_engine}",
        "minio_endpoint": "localhost:39000",
        "minio_access_key": "admin",
        "minio_secret_key": "admin123",
    })
    minio = Minio(
        settings.minio_endpoint,
        access_key=settings.minio_access_key,
        secret_key=settings.minio_secret_key,
        secure=False,
    )
    if not minio.bucket_exists(settings.minio_bucket):
        minio.make_bucket(settings.minio_bucket)

    prefix = f"e2e/{uuid4()}"
    objects = {
        f"{prefix}/schema.sql": "CREATE TABLE numbers (value INT NOT NULL);",
        f"{prefix}/solution.sql": "SELECT SUM(value) AS total FROM numbers",
        f"{prefix}/query.sql": "SELECT SUM(value) AS total FROM numbers",
        f"{prefix}/seed-1.sql": "INSERT INTO numbers VALUES (1), (2);",
        f"{prefix}/seed-2.sql": "INSERT INTO numbers VALUES (10), (20);",
    }
    for key, value in objects.items():
        upload(minio, settings.minio_bucket, key, value)

    connection = pika.BlockingConnection(pika.URLParameters(settings.rabbitmq_url))
    channel = connection.channel()
    channel.confirm_delivery()
    channel.exchange_declare(exchange="judge.jobs", exchange_type="direct", durable=True)
    channel.exchange_declare(exchange="judge.retry", exchange_type="direct", durable=True)
    channel.exchange_declare(
        exchange=settings.rabbitmq_result_exchange, exchange_type="direct", durable=True
    )
    result_queue = channel.queue_declare(queue="", exclusive=True, auto_delete=True).method.queue
    channel.queue_bind(
        queue=result_queue,
        exchange=settings.rabbitmq_result_exchange,
        routing_key=settings.rabbitmq_result_routing_key,
    )
    for queue, routing_key in (
        (settings.rabbitmq_run_queue, f"run.{settings.db_engine}"),
        (settings.rabbitmq_submit_queue, f"submit.{settings.db_engine}"),
    ):
        channel.queue_declare(queue=queue, durable=True)
        channel.queue_bind(queue=queue, exchange="judge.jobs", routing_key=routing_key)

    worker = build_worker(settings)
    worker_errors: list[BaseException] = []

    def run_worker() -> None:
        try:
            worker.run()
        except BaseException as error:
            worker_errors.append(error)
        finally:
            worker.close()

    thread = threading.Thread(target=run_worker, name="judge-e2e", daemon=True)
    thread.start()
    time.sleep(0.2)

    try:
        for kind, expected_total, has_cases in (("RUN", 1, True), ("SUBMIT", 2, False)):
            test_cases = [
                {"id": 1, "seedDataKey": f"{prefix}/seed-1.sql"},
                {"id": 2, "seedDataKey": f"{prefix}/seed-2.sql"},
            ]
            payload = {
                "submissionId": 8801,
                "kind": kind,
                "dialect": settings.db_engine.upper(),
                "questionType": "QUERY",
                "sqlQueryKey": f"{prefix}/query.sql",
                "solutionQueryKey": f"{prefix}/solution.sql",
                "schemaKey": f"{prefix}/schema.sql",
                "testCases": test_cases[:expected_total],
                "timeLimitMs": 2000,
            }
            channel.basic_publish(
                exchange="judge.jobs",
                routing_key=f"{kind.lower()}.{settings.db_engine}",
                body=json.dumps(payload).encode(),
                properties=pika.BasicProperties(delivery_mode=2, content_type="application/json"),
                mandatory=True,
            )
            method, _, body = wait_for_result(channel, result_queue)  # type: ignore[misc]
            result = json.loads(body)
            channel.basic_ack(delivery_tag=method.delivery_tag)

            assert result["submissionId"] == 8801
            assert result["status"] == "COMPLETED"
            assert result["verdict"] == "ACCEPTED"
            assert result["passedCount"] == expected_total
            assert result["totalCount"] == expected_total
            assert (result["cases"] is not None) is has_cases
    finally:
        worker.stop()
        thread.join(timeout=10)
        connection.close()

    assert not thread.is_alive()
    assert worker_errors == []
