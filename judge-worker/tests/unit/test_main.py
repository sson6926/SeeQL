from infrastructure.messaging.rabbitmq import RabbitMQWorker
from main import build_worker
from settings import Settings


def test_build_worker_composes_dependencies() -> None:
    worker = build_worker(Settings(_env_file=None))

    assert isinstance(worker, RabbitMQWorker)
