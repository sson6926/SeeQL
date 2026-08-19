package com.shawnix.seeql.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DemoService {
    private final MinioService minioService;

    public void saveText(String text) {
        minioService.saveText(text, "/notes/abc/" + UUID.randomUUID());
    }

}
