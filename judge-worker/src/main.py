import logging
import signal

from minio import Minio

from application.judge_service import JudgeService
from domain.comparator import ResultComparator
from infrastructure.database.mysql_executor import MySQLExecutor
from infrastructure.database.mysql_sandbox import MySQLSandbox
from infrastructure.messaging.rabbitmq import RabbitMQWorker
from infrastructure.storage.minio_store import MinioStore
from settings import Settings, get_settings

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
        max_run_result_bytes=settings.max_run_result_bytes,
    )
    return RabbitMQWorker(settings, service.judge)


def main() -> None:
    settings = get_settings()
    logging.basicConfig(
        level=settings.log_level.upper(),
        format="%(asctime)s %(levelname)s %(name)s %(message)s",
    )
    worker = build_worker(settings)

    def request_shutdown(_signum: int, _frame: object) -> None:
        logger.info("Shutdown requested")
        worker.stop()

    signal.signal(signal.SIGINT, request_shutdown)
    signal.signal(signal.SIGTERM, request_shutdown)

    try:
        logger.info("Judge worker started")
        worker.run()
    finally:
        logger.info("Judge worker stopping")
        worker.close()
        logger.info("Judge worker stopped")


if __name__ == "__main__":
    main()
