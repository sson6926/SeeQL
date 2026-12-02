package com.shawnix.seeql;

import com.shawnix.seeql.judge.JudgeStorage;
import io.minio.ListObjectsArgs;
import io.minio.MinioClient;
import io.minio.RemoveObjectArgs;
import io.minio.Result;
import io.minio.messages.Item;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import java.time.Instant;
import java.time.ZoneOffset;
import java.time.ZonedDateTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class JudgeStorageTests {
    private final MinioClient minio = mock(MinioClient.class);
    private final JudgeStorage storage = new JudgeStorage(minio);

    @BeforeEach
    void setUp() {
        ReflectionTestUtils.setField(storage, "bucketName", "judge-bucket");
    }

    @Test
    void rejectsPrefixesOutsideSubmissionUuidNamespaces() {
        assertThatThrownBy(() -> storage.deleteObjectsByPrefix("problems/1/"))
                .isInstanceOf(IllegalArgumentException.class);

        verifyNoInteractions(minio);
    }

    @Test
    void deletesOldOrphanedSubmissionQueryButLeavesExistingSubmissionObjectsAlone() throws Exception {
        String prefix = "judge/submissions/550e8400-e29b-41d4-a716-446655440000/";
        Result<Item> listedQuery = listedItem(prefix + "query.sql", Instant.now().minusSeconds(86_400));
        Result<Item> removableQuery = listedItem(prefix + "query.sql", Instant.now());
        when(minio.listObjects(any(ListObjectsArgs.class)))
                .thenReturn(List.of(listedQuery), List.of(removableQuery));

        storage.deleteOrphanedObjects(Instant.now().minusSeconds(3_600), key -> false);

        verify(minio, times(2)).listObjects(any(ListObjectsArgs.class));
        verify(minio).removeObject(any(RemoveObjectArgs.class));
    }

    @Test
    void keepsOldQueryWhenSubmissionStillExists() throws Exception {
        String queryKey = "judge/runs/550e8400-e29b-41d4-a716-446655440000/query.sql";
        Result<Item> listedQuery = listedItem(queryKey, Instant.now().minusSeconds(86_400));
        when(minio.listObjects(any(ListObjectsArgs.class))).thenReturn(List.of(listedQuery));

        storage.deleteOrphanedObjects(Instant.now().minusSeconds(3_600), queryKey::equals);

        verify(minio, times(1)).listObjects(any(ListObjectsArgs.class));
        verify(minio, never()).removeObject(any(RemoveObjectArgs.class));
    }

    private Result<Item> listedItem(String objectName, Instant modifiedAt) throws Exception {
        Item item = mock(Item.class);
        when(item.objectName()).thenReturn(objectName);
        when(item.lastModified()).thenReturn(ZonedDateTime.ofInstant(modifiedAt, ZoneOffset.UTC));
        Result<Item> result = mock(Result.class);
        when(result.get()).thenReturn(item);
        return result;
    }
}
