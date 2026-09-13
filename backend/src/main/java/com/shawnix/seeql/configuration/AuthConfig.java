package com.shawnix.seeql.configuration;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;
import java.time.Clock;

@Configuration
@EnableScheduling
public class AuthConfig {
    @Bean
    Clock authClock() {
        return Clock.systemUTC();
    }
}
