package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.SaveNote;
import com.shawnix.seeql.service.DemoService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/problems")
@RequiredArgsConstructor
public class ProblemController {
    private final DemoService demoService;

    @PostMapping()
    public String saveNote(@RequestBody SaveNote note) {
        demoService.saveText(note.getNote());
        return "ok";
    }
}
