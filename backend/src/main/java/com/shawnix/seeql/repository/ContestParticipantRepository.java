package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.ContestParticipant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

@Repository
public interface ContestParticipantRepository extends JpaRepository<ContestParticipant, Long> {

    boolean existsByContestIdAndUserId(Long contestId, Long userId);

    Optional<ContestParticipant> findByContestIdAndUserId(Long contestId, Long userId);

    List<ContestParticipant> findByUserIdAndContestIdIn(Long userId, Collection<Long> contestIds);
}
