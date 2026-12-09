package com.pathology.controller;

import com.pathology.dto.ResultRequest;
import com.pathology.entity.TestResult;
import com.pathology.service.TestResultService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Module 3 - Result Entry API.
 *   POST /api/results                  save a result, order becomes COMPLETED
 *   GET  /api/results/order/{orderId}  view the result of an order
 */
@RestController
@RequestMapping("/api/results")
public class TestResultController {

    private final TestResultService testResultService;

    public TestResultController(TestResultService testResultService) {
        this.testResultService = testResultService;
    }

    @PostMapping
    public ResponseEntity<TestResult> saveResult(@Valid @RequestBody ResultRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(testResultService.saveResult(request));
    }

    @GetMapping("/order/{orderId}")
    public TestResult getResultByOrder(@PathVariable Long orderId) {
        return testResultService.getResultByOrderId(orderId);
    }
}
