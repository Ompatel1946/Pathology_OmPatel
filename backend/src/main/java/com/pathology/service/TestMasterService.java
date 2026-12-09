package com.pathology.service;

import com.pathology.entity.TestMaster;
import com.pathology.exception.BadRequestException;
import com.pathology.exception.ResourceNotFoundException;
import com.pathology.repository.TestMasterRepository;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Business logic for Module 1 - Test Master.
 */
@Service
public class TestMasterService {

    private final TestMasterRepository testMasterRepository;

    // Constructor injection: Spring passes the repository in.
    public TestMasterService(TestMasterRepository testMasterRepository) {
        this.testMasterRepository = testMasterRepository;
    }

    /** All tests, or only tests whose name contains the search text. */
    public List<TestMaster> getTests(String name) {
        if (name == null || name.isBlank()) {
            return testMasterRepository.findAll();
        }
        return testMasterRepository.findByTestNameContainingIgnoreCase(name.trim());
    }

    public TestMaster getTestById(Long id) {
        return testMasterRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Test not found with id " + id));
    }

    public TestMaster createTest(TestMaster test) {
        test.setTestCode(test.getTestCode().trim().toUpperCase());
        if (testMasterRepository.existsByTestCodeIgnoreCase(test.getTestCode())) {
            throw new BadRequestException("Test code " + test.getTestCode() + " already exists");
        }
        test.setId(null); // always insert a new row
        return testMasterRepository.save(test);
    }
}
