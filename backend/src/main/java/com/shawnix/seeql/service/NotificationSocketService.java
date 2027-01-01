package com.shawnix.seeql.service;

import com.corundumstudio.socketio.SocketIOServer;
import com.shawnix.seeql.dto.response.notification.NotificationResponse;
import com.shawnix.seeql.security.JwtService;
import io.jsonwebtoken.Claims;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class NotificationSocketService {
    private final SocketIOServer server;
    private final JwtService jwtService;

    @PostConstruct
    public void start() {
        server.addConnectListener(client -> {
            try {
                String token = client.getHandshakeData().getSingleUrlParam("token");
                if (token == null || token.isBlank()) {
                    client.disconnect();
                    return;
                }
                Claims claims = jwtService.parse(token);
                Long userId = claims.get("userId", Long.class);
                if (userId == null) {
                    client.disconnect();
                    return;
                }
                client.set("userId", userId);
                client.joinRoom(userRoom(userId));
            } catch (Exception exception) {
                client.disconnect();
            }
        });
        server.start();
    }

    public void emit(Long userId, NotificationResponse payload) {
        if (userId == null || payload == null) {
            return;
        }
        server.getRoomOperations(userRoom(userId))
                .sendEvent("notification", payload);
    }

    private String userRoom(Long userId) {
        return "user:" + userId;
    }

    @PreDestroy
    public void stop() {
        server.stop();
    }
}
