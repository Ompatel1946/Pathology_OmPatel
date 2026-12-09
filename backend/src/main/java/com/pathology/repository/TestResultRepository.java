package com.pathology.repository;

import com.pathology.entity.TestResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TestResultRepository extends JpaRepository<TestResult, Long> {

    Optional<TestResult> findByTestOrderId(Long orderId);

    boolean existsByTestOrderId(Long orderId);
}
