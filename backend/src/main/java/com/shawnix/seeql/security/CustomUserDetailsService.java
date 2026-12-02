package com.shawnix.seeql.security;

import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.entity.UserRole;
import com.shawnix.seeql.repository.UserRoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {
    private final UserRoleRepository userRoleRepository;

    @Override
    @Transactional(readOnly = true, noRollbackFor = UsernameNotFoundException.class)
    public UserDetails loadUserByUsername(String email) {
        List<UserRole> relations = userRoleRepository.findAllByUser_EmailIgnoreCaseAndUser_DeletedAtIsNull(email);
        if (relations.isEmpty()) throw new UsernameNotFoundException("User not found or has no role");
        User user = relations.get(0).getUser();
        List<String> roles = relations.stream().map(relation -> relation.getRole().getName()).sorted().toList();
        return new UserPrincipal(user.getId(), user.getEmail(), user.getPassword(), roles);
    }
}
