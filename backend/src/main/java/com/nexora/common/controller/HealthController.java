package com.nexora.common.controller;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
public class HealthController {

    @GetMapping("/health")
    public Map<String, Object> health() {

        Map<String, Object> response = new LinkedHashMap<>();

        response.put("application", "NEXORA");
        response.put("status", "UP");
        response.put("version", "0.0.1");
        response.put("message", "NEXORA backend is running");
        response.put("timestamp", Instant.now().toString());

        return response;
    }
}