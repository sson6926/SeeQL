package com.shawnix.seeql.util;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class PresenceService {
    private final RedisTemplate<String, Object> redisTemplate;
    private static final String CACHE_NAME = "presence";

    @Autowired
    public PresenceService(RedisTemplate<String, Object> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }
}

