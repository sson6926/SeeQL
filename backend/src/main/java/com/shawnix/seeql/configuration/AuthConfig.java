package com.shawnix.seeql.configuration;

import com.shawnix.seeql.util.ApplicationTime;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.context.annotation.Bean;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;
import java.util.concurrent.Executor;
import java.time.Clock;

@Configuration
@EnableScheduling
@EnableAsync
public class AuthConfig {
    @Bean
    Clock authClock() {
        return Clock.system(ApplicationTime.ZONE);
    }

    @Bean(name = "rabbitPublishExecutor")
    Executor rabbitPublishExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(2);
        executor.setMaxPoolSize(8);
        executor.setQueueCapacity(500);
        executor.setThreadNamePrefix("rabbit-publish-");
        executor.initialize();
        return executor;
    }
}
