#!/usr/bin/env python3
"""Export or restore a SeeQL MySQL and MinIO snapshot."""

import argparse
import fcntl
import gzip
import hashlib
import os
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
import time
import zlib
from pathlib import Path


REPO_ROOT = Path(__file__).resolve().parents[1]
DATA_FILES = ("snapshot.info", "database.sql", "minio.tar")
SNAPSHOT_FILES = (*DATA_FILES, "SHA256SUMS")
WRITERS = {"backend", "judge-worker-mysql", "judge-worker-mssql", "minio-init"}


def output(*command):
    return subprocess.check_output(command, text=True).strip()


def mysql_command(container, *args):
    return [
        "docker", "exec", "-i", container, "sh", "-ec",
        'export MYSQL_PWD="${MYSQL_ROOT_PASSWORD:?MYSQL_ROOT_PASSWORD is required}"; '
        'command=$1; shift; exec "$command" --protocol=TCP --host=127.0.0.1 -u root "$@"',
        "sh", *args,
    ]


def wait_for_mysql(container):
    # Compose's socket healthcheck can pass during MySQL's temporary initialization.
    command = mysql_command(container, "mysql", "--execute", "SELECT 1")
    for _ in range(30):
        result = subprocess.run(
            command, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL, check=False,
        )
        if result.returncode == 0:
            return
        time.sleep(1)
    raise ValueError("Could not connect to MySQL over TCP.")


def minio_command(image, volume, *, restore=False):
    mount = f"type=volume,source={volume},target=/data"
    command = [
        "docker", "run", "--rm", "--pull", "never", "--network", "none",
        "--read-only", "--user", "0:0",
    ]
    if not restore:
        return command + [
            "--mount", mount + ",readonly", "--entrypoint", "tar", image, "-C", "/data", "-cf", "-", "."
        ]

    # MinIO's image has BusyBox. Stage the archive on the same volume before replacing its contents.
    restore_script = """
        stage=$(mktemp -d /data/.seeql-restore.XXXXXXXX)
        trap 'rm -rf -- "$stage"' EXIT
        tar -C "$stage" -xf -
        find /data -mindepth 1 -maxdepth 1 ! -name "${stage##*/}" -exec rm -rf -- {} +
        find "$stage" -mindepth 1 -maxdepth 1 -exec mv -t /data -- {} +
    """
    return command + ["-i", "--mount", mount, "--entrypoint", "sh", image, "-ec", restore_script]


def checksums(directory):
    lines = []
    for name in DATA_FILES:
        digest = hashlib.sha256()
        with (directory / name).open("rb") as source:
            for block in iter(lambda: source.read(1024 * 1024), b""):
                digest.update(block)
        lines.append(f"{digest.hexdigest()}  {name}\n")
    return "".join(lines).encode("ascii")


def unpack_snapshot(archive, directory):
    remaining = set(SNAPSHOT_FILES)
    with gzip.open(archive, "rb") as compressed:
        with tarfile.open(fileobj=compressed, mode="r|") as source:
            for member in source:
                if member.name not in remaining or not member.isfile():
                    raise ValueError(f"Unexpected snapshot member: {member.name!r}")
                with source.extractfile(member) as content, (directory / member.name).open("wb") as target:
                    shutil.copyfileobj(content, target)
                remaining.remove(member.name)
        # Read through the gzip trailer so truncation and CRC errors are reported.
        while compressed.read(1024 * 1024):
            pass
    if remaining:
        raise ValueError(f"Missing snapshot files: {', '.join(sorted(remaining))}.")
    if (directory / "SHA256SUMS").read_bytes() != checksums(directory):
        raise ValueError("Snapshot integrity check failed.")


def snapshot(args, mysql, minio, project):
    state = output("docker", "inspect", "--format", "{{.State.Status}}", minio)
    if state not in {"exited", "created"}:
        raise ValueError("Stop MinIO before taking or restoring a snapshot.")
    running = output(
        "docker", "ps", "--filter", f"label=com.docker.compose.project={project}",
        "--format", '{{.Label "com.docker.compose.service"}}',
    )
    writers = WRITERS.intersection(running.splitlines())
    if writers:
        raise ValueError(f"Stop these services first: {', '.join(sorted(writers))}.")

    volume = output(
        "docker", "inspect", "--format",
        '{{range .Mounts}}{{if and (eq .Destination "/data") (eq .Type "volume")}}{{.Name}}{{end}}{{end}}',
        minio,
    )
    if not volume:
        raise ValueError("The MinIO container must have a Docker volume mounted at /data.")
    image = output("docker", "inspect", "--format", "{{.Image}}", minio)
    database = output("docker", "exec", mysql, "sh", "-ec", 'printf "%s" "$MYSQL_DATABASE"')
    if not re.fullmatch(r"[a-zA-Z0-9_]+", database) or database.lower() in {
        "mysql", "sys", "performance_schema", "information_schema",
    }:
        raise ValueError("MYSQL_DATABASE must name the application database.")

    info = f"seeql-snapshot-v1\n{database}\n".encode("ascii")
    exporting = args.action == "export"
    with tempfile.TemporaryDirectory(
        prefix=".seeql-snapshot.", dir=args.archive.parent if exporting else None,
    ) as temp:
        directory = Path(temp)
        if exporting:
            wait_for_mysql(mysql)
            (directory / "snapshot.info").write_bytes(info)
            dump = mysql_command(
                mysql, "mysqldump", "--single-transaction", "--no-tablespaces",
                "--set-gtid-purged=OFF", "--routines", "--events", "--triggers",
                "--hex-blob", "--add-drop-database", "--databases", database,
            )
            with (directory / "database.sql").open("wb") as target:
                subprocess.run(dump, stdin=subprocess.DEVNULL, stdout=target, check=True)
            with (directory / "minio.tar").open("wb") as target:
                subprocess.run(minio_command(image, volume), stdout=target, check=True)
            (directory / "SHA256SUMS").write_bytes(checksums(directory))
            result = directory / "snapshot.tar.gz"
            with tarfile.open(result, "w:gz") as target:
                for name in SNAPSHOT_FILES:
                    target.add(directory / name, arcname=name)
            os.link(result, args.archive)
            print(f"Exported {args.archive}")
            return

        unpack_snapshot(args.archive, directory)
        if (directory / "snapshot.info").read_bytes() != info:
            raise ValueError("Snapshot format or database name does not match.")
        wait_for_mysql(mysql)
        print(f"Restoring to {project}. Keep app services stopped until both restores succeed.", flush=True)
        with (directory / "minio.tar").open("rb") as source:
            subprocess.run(minio_command(image, volume, restore=True), stdin=source, check=True)
        with (directory / "database.sql").open("rb") as source:
            subprocess.run(mysql_command(mysql, "mysql"), stdin=source, check=True)
        print(f"Imported {args.archive} into {project}")


def main():
    parser = argparse.ArgumentParser(
        description=__doc__,
        epilog="Keep MySQL running. Stop MinIO, the backend, and the judge workers first.",
    )
    actions = parser.add_subparsers(dest="action", required=True)
    actions.add_parser("export", help="create a .tar.gz snapshot").add_argument("archive", type=Path)
    restore = actions.add_parser("import", help="replace the target data from a snapshot")
    restore.add_argument("archive", type=Path)
    restore.add_argument("--replace", action="store_true", required=True)
    args = parser.parse_args()

    os.umask(0o077)
    try:
        if args.action == "export" and os.path.lexists(args.archive):
            raise FileExistsError(f"File already exists: {args.archive}")
        if args.action == "import" and not args.archive.is_file():
            raise FileNotFoundError(f"Snapshot file not found: {args.archive}")
        compose = ("docker", "compose", "--project-directory", REPO_ROOT)
        mysql = output(*compose, "ps", "--status", "running", "--quiet", "mysql").splitlines()
        minio = output(*compose, "ps", "--all", "--quiet", "minio").splitlines()
        if len(mysql) != 1 or len(minio) != 1:
            raise ValueError("Start one MySQL container and make sure one MinIO container has been created.")
        project = output(
            "docker", "inspect", "--format", '{{index .Config.Labels "com.docker.compose.project"}}', mysql[0],
        )
        lock_dir = Path(os.environ.get("XDG_RUNTIME_DIR") or tempfile.gettempdir()) / f"seeql-snapshot-{os.getuid()}"
        lock_dir.mkdir(exist_ok=True)
        with (lock_dir / f"{project}.lock").open("a") as lock:
            try:
                fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError:
                raise ValueError(f"Another snapshot is in progress for {project}.") from None
            snapshot(args, mysql[0], minio[0], project)
    except (OSError, EOFError, tarfile.TarError, zlib.error, ValueError, subprocess.CalledProcessError) as error:
        print(f"Snapshot error: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
