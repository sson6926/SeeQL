package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.role.RoleRequest;
import com.shawnix.seeql.dto.response.role.RoleResponse;
import com.shawnix.seeql.entity.RoleEntity;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.RoleRepository;
import com.shawnix.seeql.repository.UserRoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoleService {
    private final RoleRepository roleRepository;
    private final UserRoleRepository userRoleRepository;

    @Transactional
    public RoleResponse create(RoleRequest request) {
        String name = normalize(request.getName());
        if (roleRepository.existsByNameIgnoreCase(name)) throw new AppException(ErrorCode.ROLE_EXISTED);
        RoleEntity role = RoleEntity.builder()
                .name(name)
                .build();

        return toResponse(roleRepository.save(role));
    }

    @Transactional(readOnly = true)
    public List<RoleResponse> getAll() { return roleRepository.findAll().stream().map(this::toResponse).toList(); }

    @Transactional
    public RoleResponse update(Long id, RoleRequest request) {
        RoleEntity role = get(id);
        String name = normalize(request.getName());
        if (roleRepository.existsByNameIgnoreCaseAndIdNot(name, id)) throw new AppException(ErrorCode.ROLE_EXISTED);
        role.setName(name);
        return toResponse(roleRepository.save(role));
    }

    @Transactional
    public void delete(Long id) {
        RoleEntity role = get(id);
        if (userRoleRepository.existsByRole_Id(id)) throw new AppException(ErrorCode.ROLE_IN_USE);
        roleRepository.delete(role);
    }

    private RoleEntity get(Long id) {
        return roleRepository.findById(id).orElseThrow(() -> new AppException(ErrorCode.ROLE_NOT_FOUND));
    }
    private String normalize(String name) { return name.trim().toUpperCase(); }
    private RoleResponse toResponse(RoleEntity role) {
        return RoleResponse.builder()
                .id(role.getId())
                .name(role.getName())
                .build();
    }
}
