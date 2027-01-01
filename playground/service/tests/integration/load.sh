#!/usr/bin/env bash
# Run against local Playground images, with a dedicated network, Redis and IPC volume.
set -euo pipefail
cd "$(dirname "$0")"
group="pg-load-$$"
service=seeql-playground-service:local
cleanup() {
    docker rm -f "$group-api" "$group-broker" "$group-redis" >/dev/null 2>&1 || true
    docker ps -aq --filter "label=seeql.playground=$group" | xargs -r docker rm -f
    docker network rm "$group" >/dev/null
    docker volume rm "$group" >/dev/null
}
docker network create --internal "$group" >/dev/null
trap cleanup EXIT
docker volume create "$group" >/dev/null
docker run -d --name "$group-redis" --network "$group" redis:7-alpine >/dev/null
docker run -d --name "$group-broker" --user 0:0 --network none -e IPC_VOLUME="$group" \
    -v /var/run/docker.sock:/var/run/docker.sock -v "$group:/ipc" "$service" \
    uvicorn broker:app --uds /ipc/control.sock >/dev/null
docker run -d --name "$group-api" --network "$group" -v "$group:/ipc:ro" -v "$PWD:/tests:ro" \
    -e REDIS_URL="redis://$group-redis:6379" -e BACKEND_URL=http://localhost:8111 "$service" \
    sh -c 'uvicorn load_auth:app --app-dir /tests --port 8111 --no-access-log &
        exec uvicorn api:app --port 8000 --ws-max-size 1048576 --no-access-log' >/dev/null
docker exec "$group-api" python /tests/load.py
