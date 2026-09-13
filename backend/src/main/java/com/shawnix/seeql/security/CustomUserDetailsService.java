package com.shawnix.seeql.security;

import com.shawnix.seeql.entity.RoleEntity;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.entity.UserRole;
import com.shawnix.seeql.repository.RoleRepository;
import com.shawnix.seeql.repository.UserRepository;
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
    private final UserRepository userRepository;
    private final UserRoleRepository userRoleRepository;
    private final RoleRepository roleRepository;

    @Override
    @Transactional(readOnly = true, noRollbackFor = UsernameNotFoundException.class)
    public UserDetails loadUserByUsername(String email) {
        User user = userRepository.findByEmailIgnoreCaseAndDeletedAtIsNull(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        UserRole userRole = userRoleRepository.findFirstByUserId(user.getId())
                .orElseThrow(() -> new UsernameNotFoundException("User has no role"));
        RoleEntity role = roleRepository.findById(userRole.getRoleId())
                .orElseThrow(() -> new UsernameNotFoundException("Role not found"));
        return new UserPrincipal(user.getId(), user.getEmail(), user.getPassword(), role.getName());
    }
}
