package com.shawnix.seeql.judge;

import io.minio.ListObjectsArgs;
import io.minio.MinioClient;
import io.minio.RemoveObjectArgs;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import java.time.Instant;
import java.util.HashSet;
import java.util.Set;
import java.util.function.Predicate;

@Service
@RequiredArgsConstructor
public class JudgeStorage {
    private final MinioClient minioClient;

    @Value("${minio.bucket-name}")
    private String bucketName;

    // Xóa các file do submission tạo trong MinIO, hiện gồm query.sql.
    public void deleteObjectsByPrefix(String objectPrefix) {
        if (!objectPrefix.matches("judge/(runs|submissions)/[a-f0-9-]{36}/")) {
            throw new IllegalArgumentException("Invalid judge object prefix");
        }
        try {
            for (var objectResult : minioClient.listObjects(ListObjectsArgs.builder()
                    .bucket(bucketName)
                    .prefix(objectPrefix)
                    .recursive(true)
                    .build())) {
                minioClient.removeObject(RemoveObjectArgs.builder()
                        .bucket(bucketName)
                        .object(objectResult.get().objectName())
                        .build());
            }
        } catch (Exception exception) {
            throw new IllegalStateException("Cannot remove judge objects", exception);
        }
    }

    // Chỉ xử lý thư mục có UUID của submission, không đụng đến các object của problem.
    // Query bị mồ côi khi file còn trên MinIO nhưng bản ghi submission không còn trong DB, ví dụ sau rollback.
    public void deleteOrphanedObjects(Instant orphanedBefore, Predicate<String> submissionExists) {
        try {
            Set<String> checkedObjectPrefixes = new HashSet<>();
            for (var objectResult : minioClient.listObjects(ListObjectsArgs.builder()
                    .bucket(bucketName)
                    .prefix("judge/")
                    .recursive(true)
                    .build())) {
                var objectItem = objectResult.get();
                String[] objectPathSegments = objectItem.objectName().split("/");
                if (objectPathSegments.length < 4
                        || !objectPathSegments[2].matches("[a-f0-9-]{36}")
                        || !Set.of("runs", "submissions").contains(objectPathSegments[1])) {
                    continue;
                }

                String submissionObjectPrefix = "judge/"
                        + objectPathSegments[1]
                        + "/"
                        + objectPathSegments[2]
                        + "/";
                boolean isOrphaned = !submissionExists.test(submissionObjectPrefix + "query.sql");
                if (objectItem.lastModified().toInstant().isBefore(orphanedBefore)
                        && checkedObjectPrefixes.add(submissionObjectPrefix)
                        && isOrphaned) {
                    deleteObjectsByPrefix(submissionObjectPrefix);
                }
            }
        } catch (Exception exception) {
            throw new IllegalStateException("Judge object cleanup failed", exception);
        }
    }
}
