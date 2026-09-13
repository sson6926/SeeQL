package com.shawnix.seeql.repository;

import com.shawnix.seeql.entity.UserRole;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface UserRoleRepository extends JpaRepository<UserRole, Long> {
    @EntityGraph(attributePaths = "role")
    List<UserRole> findAllByUser_Id(Long userId);

    boolean existsByUser_IdAndRole_Id(Long userId, Long roleId);

    @EntityGraph(attributePaths = "role")
    List<UserRole> findAllByUser_IdIn(Collection<Long> userIds);

    @EntityGraph(attributePaths = {"user", "role"})
    List<UserRole> findAllByUser_EmailIgnoreCaseAndUser_DeletedAtIsNull(String email);

    boolean existsByRole_Id(Long roleId);
}
