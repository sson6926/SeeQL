package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.enums.ContestStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ContestRepository extends JpaRepository<Contest, Long> {

    @Query("""
        SELECT c FROM Contest c
        WHERE c.deletedAt IS NULL
          AND (:status IS NULL OR c.status = :status)
          AND (:keyword IS NULL OR LOWER(c.title) LIKE LOWER(CONCAT('%', :keyword, '%')))
    """)
    Page<Contest> searchAdmin(
            @Param("status") ContestStatus status,
            @Param("keyword") String keyword,
            Pageable pageable
    );

    @Query("""
        SELECT c FROM Contest c
        WHERE c.deletedAt IS NULL
          AND (:status IS NULL OR c.status = :status)
          AND (:status IS NOT NULL OR c.status != com.shawnix.seeql.enums.ContestStatus.CANCELLED)
          AND (:keyword IS NULL OR LOWER(c.title) LIKE LOWER(CONCAT('%', :keyword, '%')))
    """)
    Page<Contest> searchPublic(
            @Param("status") ContestStatus status,
            @Param("keyword") String keyword,
            Pageable pageable
    );

    Optional<Contest> findByIdAndDeletedAtIsNull(Long id);

    Optional<Contest> findBySlugAndDeletedAtIsNull(String slug);

    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);
}
