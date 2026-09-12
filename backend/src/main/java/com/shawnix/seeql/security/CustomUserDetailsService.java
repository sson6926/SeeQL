package com.shawnix.seeql.security;

import com.shawnix.seeql.entity.RoleEntity;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.entity.UserRole;
import com.shawnix.seeql.repository.UserRoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {
    private final UserRoleRepository userRoleRepository;

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String email) {
        UserRole relation = userRoleRepository.findByUser_EmailIgnoreCaseAndUser_DeletedAtIsNull(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found or has no role"));
        User user = relation.getUser();
        RoleEntity role = relation.getRole();
        return new UserPrincipal(user.getId(), user.getEmail(), user.getPassword(), role.getName());
    }
}
