package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.RefreshToken;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface RefreshTokenRepository extends JpaRepository<RefreshToken, Long> {
    // Resolve the owner without loading a stale token into the persistence context.
    @Query("select t.userId from RefreshToken t where t.tokenHash = :hash")
    Optional<Long> findOwner(@Param("hash") String hash);

    @Query("select t.familyId from RefreshToken t where t.tokenHash = :hash and t.userId = :userId and t.revokedAt is null and t.expiresAt > :now")
    Optional<String> findActiveFamilyIdByHash(@Param("hash") String hash, @Param("userId") Long userId, @Param("now") LocalDateTime now);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select t from RefreshToken t where t.tokenHash = :hash")
    Optional<RefreshToken> findLockedByHash(@Param("hash") String hash);

    @Query("select t from RefreshToken t where t.userId = :userId and t.revokedAt is null and t.usedAt is null and t.expiresAt > :now order by coalesce(t.lastActiveAt, t.createdAt) desc")
    List<RefreshToken> findActiveSessionsByUserId(@Param("userId") Long userId, @Param("now") LocalDateTime now);

    @Query("select distinct t.familyId from RefreshToken t where t.userId = :userId and t.revokedAt is null and t.expiresAt > :now")
    List<String> findActiveFamilyIdsByUserId(@Param("userId") Long userId, @Param("now") LocalDateTime now);

    @Query("select distinct t.familyId from RefreshToken t where t.userId = :userId and t.familyId <> :excludeFamilyId and t.revokedAt is null and t.expiresAt > :now")
    List<String> findActiveFamilyIdsByUserIdExcluding(@Param("userId") Long userId, @Param("excludeFamilyId") String excludeFamilyId, @Param("now") LocalDateTime now);

    @Modifying(flushAutomatically = true)
    @Query("update RefreshToken t set t.revokedAt = :now where t.familyId = :family and t.revokedAt is null")
    int revokeFamily(@Param("family") String family, @Param("now") LocalDateTime now);

    @Modifying(flushAutomatically = true)
    @Query("update RefreshToken t set t.revokedAt = :now where t.userId = :userId and t.familyId = :family and t.revokedAt is null")
    int revokeFamilyForUser(@Param("userId") Long userId, @Param("family") String family, @Param("now") LocalDateTime now);

    @Modifying(flushAutomatically = true)
    @Query("update RefreshToken t set t.revokedAt = :now where t.userId = :userId and t.familyId <> :excludeFamily and t.revokedAt is null")
    int revokeOtherFamiliesForUser(@Param("userId") Long userId, @Param("excludeFamily") String excludeFamily, @Param("now") LocalDateTime now);

    @Modifying(flushAutomatically = true)
    @Query("update RefreshToken t set t.revokedAt = :now where t.userId = :userId and t.revokedAt is null")
    int revokeAllForUser(@Param("userId") Long userId, @Param("now") LocalDateTime now);

    // Each batch commits separately, avoiding one large overnight transaction.
    @Transactional
    @Modifying
    @Query(value = "DELETE FROM refresh_tokens WHERE expires_at <= :cutoff ORDER BY expires_at, id LIMIT :batchSize", nativeQuery = true)
    int deleteExpiredBatch(@Param("cutoff") LocalDateTime cutoff, @Param("batchSize") int batchSize);
}
