import asyncio
import logging
import signal

from minio import Minio

from seeql_judge.application.judge_service import JudgeService
from seeql_judge.domain.comparator import ResultComparator
from seeql_judge.infrastructure.database.mysql_executor import MySQLExecutor
from seeql_judge.infrastructure.database.mysql_sandbox import MySQLSandbox
from seeql_judge.infrastructure.messaging.rabbitmq import RabbitMQWorker
from seeql_judge.infrastructure.storage.minio_store import MinioStore
from seeql_judge.settings import Settings, get_settings

logger = logging.getLogger(__name__)


def build_worker(settings: Settings) -> RabbitMQWorker:
    minio_client = Minio(
        endpoint=settings.minio_endpoint,
        access_key=settings.minio_access_key,
        secret_key=settings.minio_secret_key,
        secure=settings.minio_secure,
    )
    service = JudgeService(
        storage=MinioStore(minio_client, settings.minio_bucket),
        sandbox_manager=MySQLSandbox(settings),
        executor=MySQLExecutor(settings),
        comparator=ResultComparator(),
    )
    return RabbitMQWorker(settings, service.judge)


async def main() -> None:
    settings = get_settings()
    logging.basicConfig(
        level=settings.log_level.upper(),
        format="%(asctime)s %(levelname)s %(name)s %(message)s",
    )
    worker = build_worker(settings)
    stop = asyncio.Event()
    loop = asyncio.get_running_loop()

    for shutdown_signal in (signal.SIGINT, signal.SIGTERM):
        loop.add_signal_handler(shutdown_signal, stop.set)

    try:
        await worker.start()
        logger.info("Judge worker started")
        await stop.wait()
    finally:
        logger.info("Judge worker stopping")
        await worker.close()
        logger.info("Judge worker stopped")
