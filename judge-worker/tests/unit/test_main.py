from seeql_judge.infrastructure.messaging.rabbitmq import RabbitMQWorker
from seeql_judge.main import build_worker
from seeql_judge.settings import Settings


def test_build_worker_composes_dependencies() -> None:
    worker = build_worker(Settings(_env_file=None))

    assert isinstance(worker, RabbitMQWorker)
