package com.shawnix.seeql.judge;

import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import io.minio.CopyObjectArgs;
import io.minio.CopySource;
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

    public void copyObject(String sourceObjectKey, String destinationObjectKey) {
        try {
            minioClient.copyObject(CopyObjectArgs.builder()
                    .bucket(bucketName)
                    .object(destinationObjectKey)
                    .source(CopySource.builder().bucket(bucketName).object(sourceObjectKey).build())
                    .build());
        } catch (Exception exception) {
            throw new AppException(ErrorCode.JUDGING_SNAPSHOT_UNAVAILABLE);
        }
    }

    // Xóa toàn bộ file trong thư mục snapshot của một submission.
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

    // Only this module's UUID namespaces are eligible. Never touch problem assets.
    /*
    * Một snapshot bị orphan khi file còn trong MinIO nhưng submission tương ứng không tồn tại trong database. Trường hợp này có thể xảy ra khi:
      1. Backend copy file snapshot lên MinIO
      2. Transaction database rollback / lỗi trước khi lưu submission
      3. File MinIO vẫn còn
      4. Bảng submission không có record tương ứng
    * */
    public void deleteOrphanedObjects(Instant orphanedBefore, Predicate<String> submissionSnapshotExists) {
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
                boolean isOrphaned = !submissionSnapshotExists.test(submissionObjectPrefix + "query.sql");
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
