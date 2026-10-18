package com.shawnix.seeql.configuration;

import com.corundumstudio.socketio.Configuration;
import com.corundumstudio.socketio.SocketIOServer;
import org.springframework.context.annotation.Bean;

@org.springframework.context.annotation.Configuration
public class SocketIoConfig {
    @Bean
    public SocketIOServer socketIOServer(
            @org.springframework.beans.factory.annotation.Value("${app.socketio.host:0.0.0.0}") String host,
            @org.springframework.beans.factory.annotation.Value("${app.socketio.port:9092}") int port) {
        Configuration config = new Configuration();
        config.setHostname(host);
        config.setPort(port);
        // Socket.IO has a single-origin setting; connections still require a valid JWT.
        config.setOrigin("*");
        return new SocketIOServer(config);
    }
}
