package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.common.ApiResponse;
import com.shawnix.seeql.dto.request.role.RoleRequest;
import com.shawnix.seeql.dto.response.role.RoleResponse;
import com.shawnix.seeql.service.RoleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/roles")
@RequiredArgsConstructor
public class RoleController {
    private final RoleService roleService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<RoleResponse> create(@Valid @RequestBody RoleRequest request) {
        return response(201, "Role created successfully", roleService.create(request));
    }
    @GetMapping
    public ApiResponse<List<RoleResponse>> getAll() {
        return response(200, "Roles fetched successfully", roleService.getAll());
    }
    @PutMapping("/{id}")
    public ApiResponse<RoleResponse> update(@PathVariable Long id, @Valid @RequestBody RoleRequest request) {
        return response(200, "Role updated successfully", roleService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        roleService.delete(id);
        return response(200, "Role deleted successfully", null);
    }
    private <T> ApiResponse<T> response(int code, String message, T data) {
        return ApiResponse.<T>builder()
                .code(code)
                .message(message)
                .data(data)
                .build();
    }
}
