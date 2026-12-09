package com.pathology.repository;

import com.pathology.entity.TestMaster;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TestMasterRepository extends JpaRepository<TestMaster, Long> {

    // Spring Data builds the SQL from the method name:
    // ... WHERE UPPER(test_name) LIKE UPPER('%name%')
    List<TestMaster> findByTestNameContainingIgnoreCase(String name);

    boolean existsByTestCodeIgnoreCase(String testCode);
}
