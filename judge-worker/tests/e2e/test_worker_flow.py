import asyncio
import io
import json
import os
from uuid import uuid4

import aio_pika
import pytest
from aio_pika.abc import AbstractQueue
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


async def wait_for_message(
    queue: AbstractQueue, timeout_seconds: float = 20
) -> aio_pika.IncomingMessage:
    async with asyncio.timeout(timeout_seconds):
        while True:
            message = await queue.get(fail=False)
            if message is not None:
                return message
            await asyncio.sleep(0.05)


@pytest.mark.asyncio
async def test_worker_processes_run_and_submit_jobs() -> None:
    settings = e2e_settings()
    minio = Minio(
        settings.minio_endpoint,
        access_key=settings.minio_access_key,
        secret_key=settings.minio_secret_key,
        secure=False,
    )
    if not await asyncio.to_thread(minio.bucket_exists, settings.minio_bucket):
        await asyncio.to_thread(minio.make_bucket, settings.minio_bucket)

    prefix = f"e2e/{uuid4()}"
    objects = {
        f"{prefix}/schema.sql": "CREATE TABLE numbers (value INT NOT NULL);",
        f"{prefix}/solution.sql": "SELECT SUM(value) AS total FROM numbers",
        f"{prefix}/query.sql": "SELECT SUM(value) AS total FROM numbers",
        f"{prefix}/seed-1.sql": "INSERT INTO numbers VALUES (1), (2);",
        f"{prefix}/seed-2.sql": "INSERT INTO numbers VALUES (10), (20);",
    }
    for key, value in objects.items():
        await asyncio.to_thread(upload, minio, settings.minio_bucket, key, value)

    connection = await aio_pika.connect_robust(settings.rabbitmq_url)
    channel = await connection.channel(publisher_confirms=True)
    result_exchange = await channel.declare_exchange(
        settings.rabbitmq_result_exchange, aio_pika.ExchangeType.DIRECT, durable=True
    )
    result_queue = await channel.declare_queue(exclusive=True, auto_delete=True)
    await result_queue.bind(result_exchange, settings.rabbitmq_result_routing_key)

    worker = build_worker(settings)
    await worker.start()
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
            await channel.default_exchange.publish(
                aio_pika.Message(
                    json.dumps(payload).encode(),
                    delivery_mode=aio_pika.DeliveryMode.PERSISTENT,
                    content_type="application/json",
                ),
                routing_key=settings.rabbitmq_job_queue,
                mandatory=True,
            )
            message = await wait_for_message(result_queue)
            result = json.loads(message.body)
            await message.ack()

            assert result["jobId"] == job_id
            assert result["status"] == "DONE"
            assert result["verdict"] == "ACCEPTED"
            assert result["passedCases"] == expected_total
            assert result["totalCases"] == expected_total
            assert (result["preview"] is not None) is has_preview
    finally:
        await worker.close()
        await channel.close()
        await connection.close()
