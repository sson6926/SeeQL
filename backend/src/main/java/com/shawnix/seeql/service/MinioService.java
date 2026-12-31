package com.shawnix.seeql.service;

import io.minio.GetObjectArgs;
import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import io.minio.RemoveObjectArgs;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;

import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;

@Slf4j
@Service
@RequiredArgsConstructor
public class MinioService {
    private final MinioClient minioClient;
    @Value("${minio.bucket-name}")
    private String bucket;
    @Value("${minio.public-bucket-name:seeql-public}")
    private String publicBucket;

    public String uploadFile(MultipartFile file, String objectName) {
        try (var input = file.getInputStream()) {
            minioClient.putObject(
                    PutObjectArgs.builder()
                        .bucket(bucket)
                            .object(objectName)
                            .stream(input, file.getSize(), -1)
                            .contentType(file.getContentType())
                            .build()
            );
            return objectName;
        } catch (Exception e) {
            throw new AppException(ErrorCode.MINIO_OPERATION_FAILED);
        }
    }


    public void saveText(String text, String objectKey) {
        try {
            byte[] bytes = text.getBytes(StandardCharsets.UTF_8);

            minioClient.putObject(
                    PutObjectArgs.builder()
                        .bucket(bucket)
                            .object(objectKey)
                            .stream(
                                    new ByteArrayInputStream(bytes),
                                    bytes.length,
                                    -1
                            )
                            .contentType("text/plain")
                            .build()
            );
        } catch (Exception e) {
            throw new AppException(ErrorCode.MINIO_OPERATION_FAILED);
        }
    }


    public String readText(String objectKey) {
        if (objectKey == null) return null;
        try (var input = minioClient.getObject(GetObjectArgs.builder()
                .bucket(bucket).object(objectKey).build())) {
            return new String(input.readAllBytes(), StandardCharsets.UTF_8);
        } catch (Exception e) {
            throw new AppException(ErrorCode.MINIO_OPERATION_FAILED);
        }
    }

    public String uploadPublicBytes(byte[] bytes, String objectKey, String contentType) {
        try (var input = new ByteArrayInputStream(bytes)) {
            minioClient.putObject(
                    PutObjectArgs.builder()
                            .bucket(publicBucket)
                            .object(objectKey)
                            .stream(input, bytes.length, -1)
                            .contentType(contentType)
                            .build()
            );
            return objectKey;
        } catch (Exception e) {
            throw new AppException(ErrorCode.MINIO_OPERATION_FAILED);
        }
    }

    public void deletePublicObjectQuietly(String objectKey) {
        if (objectKey == null || objectKey.isBlank()) {
            return;
        }
        try {
            minioClient.removeObject(
                    RemoveObjectArgs.builder()
                            .bucket(publicBucket)
                            .object(objectKey)
                            .build()
            );
        } catch (Exception e) {
            log.warn("Failed to remove public object '{}' from bucket '{}'", objectKey, publicBucket, e);
        }
    }
}
