package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Notification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.Optional;

public interface NotificationRepository extends JpaRepository<Notification, Long>, JpaSpecificationExecutor<Notification> {

    Page<Notification> findByUserIdOrderByCreatedAtDesc(Long userId, Pageable pageable);

    Optional<Notification> findByIdAndUserId(Long id, Long userId);

    Optional<Notification> findByUserIdAndDedupKey(Long userId, String dedupKey);

    long countByUserIdAndReadAtIsNull(Long userId);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query(value = """
            INSERT IGNORE INTO notification
                (user_id, type, title, message, target_type, target_id, target_ref, dedup_key, read_at, created_at, updated_at)
            VALUES
                (:userId, :type, :title, :message, :targetType, :targetId, :targetRef, :dedupKey, NULL, :now, :now)
            """, nativeQuery = true)
    int insertIgnoreWithDedup(
            @Param("userId") Long userId,
            @Param("type") String type,
            @Param("title") String title,
            @Param("message") String message,
            @Param("targetType") String targetType,
            @Param("targetId") Long targetId,
            @Param("targetRef") String targetRef,
            @Param("dedupKey") String dedupKey,
            @Param("now") LocalDateTime now
    );

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("""
            update Notification n
            set n.readAt = :now, n.updatedAt = :now
            where n.user.id = :userId and n.readAt is null
            """)
    int markAllAsRead(@Param("userId") Long userId, @Param("now") LocalDateTime now);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("""
            update Notification n
            set n.readAt = :now, n.updatedAt = :now
            where n.user.id = :userId and n.id in :ids and n.readAt is null
            """)
    int markManyAsRead(
            @Param("userId") Long userId,
            @Param("ids") Collection<Long> ids,
            @Param("now") LocalDateTime now
    );

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("delete from Notification n where n.user.id = :userId and n.id = :id")
    int deleteByIdAndUserId(@Param("id") Long id, @Param("userId") Long userId);

    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("delete from Notification n where n.user.id = :userId and n.id in :ids")
    int deleteManyByUserIdAndIdIn(@Param("userId") Long userId, @Param("ids") Collection<Long> ids);
}
