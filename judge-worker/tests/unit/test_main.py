from infrastructure.messaging.rabbitmq import RabbitMQWorker
from main import build_worker
from settings import Settings


def test_build_worker_composes_dependencies(settings: Settings) -> None:
    worker = build_worker(settings)

    assert isinstance(worker, RabbitMQWorker)
