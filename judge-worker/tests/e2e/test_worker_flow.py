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


def e2e_settings() -> Settings:
    return Settings(
        _env_file=None,
        rabbitmq_url="amqp://guest:guest@localhost:35672/",
        minio_endpoint="localhost:39000",
        minio_access_key="admin",
        minio_secret_key="admin123",
        mysql_host="localhost",
        mysql_port=33307,
        mysql_admin_user="root",
        mysql_admin_password="root",
    )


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


def test_worker_processes_run_and_submit_jobs() -> None:
    settings = e2e_settings()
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
    channel.exchange_declare(
        exchange=settings.rabbitmq_result_exchange, exchange_type="direct", durable=True
    )
    result_queue = channel.queue_declare(queue="", exclusive=True, auto_delete=True).method.queue
    channel.queue_bind(
        queue=result_queue,
        exchange=settings.rabbitmq_result_exchange,
        routing_key=settings.rabbitmq_result_routing_key,
    )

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
    deadline = time.monotonic() + 10
    while time.monotonic() < deadline:
        try:
            channel.queue_declare(queue=settings.rabbitmq_job_queue, passive=True)
            break
        except pika.exceptions.ChannelClosedByBroker:
            channel = connection.channel()
            time.sleep(0.05)
    else:
        raise TimeoutError("Worker did not declare its job queue")

    try:
        for kind, expected_total, has_preview in (("RUN", 1, True), ("SUBMIT", 2, False)):
            job_id = str(uuid4())
            payload = {
                "jobId": job_id,
                "submissionId": 8801,
                "kind": kind,
                "questionType": "QUERY",
                "queryKey": f"{prefix}/query.sql",
                "solutionKey": f"{prefix}/solution.sql",
                "schemaKey": f"{prefix}/schema.sql",
                "testCases": [
                    {
                        "id": 1,
                        "name": "sample",
                        "seedKey": f"{prefix}/seed-1.sql",
                        "sample": True,
                    },
                    {
                        "id": 2,
                        "name": "hidden",
                        "seedKey": f"{prefix}/seed-2.sql",
                        "sample": False,
                    },
                ],
                "timeLimitMs": 2000,
            }
            channel.basic_publish(
                exchange="",
                routing_key=settings.rabbitmq_job_queue,
                body=json.dumps(payload).encode(),
                properties=pika.BasicProperties(delivery_mode=2, content_type="application/json"),
                mandatory=True,
            )
            method, _, body = wait_for_result(channel, result_queue)  # type: ignore[misc]
            result = json.loads(body)
            channel.basic_ack(delivery_tag=method.delivery_tag)

            assert result["jobId"] == job_id
            assert result["status"] == "DONE"
            assert result["verdict"] == "ACCEPTED"
            assert result["passedCases"] == expected_total
            assert result["totalCases"] == expected_total
            assert (result["preview"] is not None) is has_preview
    finally:
        worker.stop()
        thread.join(timeout=10)
        connection.close()

    assert not thread.is_alive()
    assert worker_errors == []
