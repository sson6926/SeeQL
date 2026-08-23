package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.auth.LoginRequest;
import com.shawnix.seeql.dto.response.auth.AuthResponse;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.security.JwtService;
import com.shawnix.seeql.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthResponse login(LoginRequest request) {
        try {
            var authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(
                    request.getEmail().trim().toLowerCase(), request.getPassword()));
            UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
            return AuthResponse.builder()
                    .accessToken(jwtService.generateToken(principal))
                    .expiresIn(jwtService.getExpirationMs() / 1000)
                    .userId(principal.id())
                    .role(principal.role())
                    .build();
        } catch (BadCredentialsException ex) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }
    }
}
