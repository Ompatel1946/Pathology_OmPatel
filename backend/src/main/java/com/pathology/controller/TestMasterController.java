package com.pathology.controller;

import com.pathology.entity.TestMaster;
import com.pathology.service.TestMasterService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Module 1 - Test Master API.
 *   GET  /api/tests             list all tests
 *   GET  /api/tests?name=sugar  search by test name
 *   POST /api/tests             add a test
 */
@RestController
@RequestMapping("/api/tests")
public class TestMasterController {

    private final TestMasterService testMasterService;

    public TestMasterController(TestMasterService testMasterService) {
        this.testMasterService = testMasterService;
    }

    @GetMapping
    public List<TestMaster> getTests(@RequestParam(required = false) String name) {
        return testMasterService.getTests(name);
    }

    @PostMapping
    public ResponseEntity<TestMaster> createTest(@Valid @RequestBody TestMaster test) {
        return ResponseEntity.status(HttpStatus.CREATED).body(testMasterService.createTest(test));
    }
}
