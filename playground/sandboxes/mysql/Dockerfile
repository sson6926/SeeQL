FROM mysql:8.4

RUN microdnf install -y python3 python3-pip \
    && pip3 install --no-cache-dir pymysql==1.1.1 \
    && microdnf clean all \
    && rm -rf /var/cache/dnf /var/cache/yum \
    && groupadd -g 10001 playground \
    && useradd -u 10001 -g 10001 -M -s /sbin/nologin playground

RUN mkdir -p /opt/mysql-template /tmp/mysql-init-tmp \
    && chown -R 10001:10001 /opt/mysql-template /tmp/mysql-init-tmp \
    && mysqld \
        --no-defaults \
        --user=playground \
        --initialize-insecure \
        --datadir=/opt/mysql-template \
        --tmpdir=/tmp/mysql-init-tmp \
        --skip-log-bin \
        --performance_schema=OFF \
        --innodb_buffer_pool_size=32M \
        --innodb_redo_log_capacity=8388608 \
        --innodb_doublewrite=OFF \
    && chown -R 10001:10001 /opt/mysql-template \
    && rm -rf /tmp/mysql-init-tmp

RUN pip3 install --no-cache-dir --target /usr/lib/python3.9/site-packages pymysql==1.1.1 \
    && python3 -IB -c "import pymysql"

WORKDIR /app
ENV TMPDIR=/workspace/tmp
COPY executor.py ./

USER 10001:10001
ENTRYPOINT ["python3", "-IB", "executor.py"]
