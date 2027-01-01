package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import jakarta.persistence.LockModeType;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long>, JpaSpecificationExecutor<User> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select u from User u where u.id = :id and u.deletedAt is null")
    Optional<User> findActiveForUpdate(@Param("id") Long id);

    Optional<User> findByEmailIgnoreCaseAndDeletedAtIsNull(String email);
    Optional<User> findByIdAndDeletedAtIsNull(Long id);
    Page<User> findAllByDeletedAtIsNull(Pageable pageable);
    boolean existsByEmail(String email);

    @Query("select u.id from User u where u.deletedAt is null")
    java.util.List<Long> findAllActiveIds();

    @Query("""
            select distinct u.id from User u
            where u.deletedAt is null
              and exists (
                  select ur.id from UserRole ur
                  where ur.user = u and upper(ur.role.name) = upper(:roleName)
              )
            """)
    java.util.List<Long> findActiveIdsByRoleName(@Param("roleName") String roleName);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select u from User u where u.id = :id and u.deletedAt is null")
    Optional<User> findActiveByIdForUpdate(@Param("id") Long id);

    @Query(
            value = """
                select u from User u
                where u.deletedAt is null
                  and exists (
                      select ur.id from UserRole ur
                      where ur.user = u and upper(ur.role.name) = 'USER'
                  )
                  and not exists (
                      select cp.id from ContestParticipant cp
                      where cp.contest.id = :contestId and cp.user = u
                  )
                  and (:name is null or lower(u.name) like lower(concat('%', :name, '%'))
                       or lower(u.email) like lower(concat('%', :name, '%')))
            """,
            countQuery = """
                select count(u.id) from User u
                where u.deletedAt is null
                  and exists (
                      select ur.id from UserRole ur
                      where ur.user = u and upper(ur.role.name) = 'USER'
                  )
                  and not exists (
                      select cp.id from ContestParticipant cp
                      where cp.contest.id = :contestId and cp.user = u
                  )
                  and (:name is null or lower(u.name) like lower(concat('%', :name, '%'))
                       or lower(u.email) like lower(concat('%', :name, '%')))
            """
    )
    Page<User> findContestCandidates(
            @Param("contestId") Long contestId,
            @Param("name") String name,
            Pageable pageable
    );
}
