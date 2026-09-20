# SeeQL Judge Worker

Asynchronous worker that judges MySQL `SELECT` submissions using an isolated database per job.

## Development

```bash
python3 -m venv .venv
.venv/bin/pip install -e '.[dev]'
.venv/bin/pytest
.venv/bin/ruff check .
.venv/bin/mypy src
```

Integration and end-to-end tests use the isolated stack in `tests/e2e/compose.yml`:

```bash
docker compose -f tests/e2e/compose.yml up -d --wait
JUDGE_INTEGRATION=1 JUDGE_E2E=1 .venv/bin/pytest
docker compose -f tests/e2e/compose.yml down -v
```

Run the worker with the variables documented in `.env.example`:

```bash
python -m seeql_judge
```

