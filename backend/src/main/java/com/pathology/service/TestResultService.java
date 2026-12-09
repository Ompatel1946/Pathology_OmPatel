package com.pathology.service;

import com.pathology.dto.ResultRequest;
import com.pathology.entity.TestOrder;
import com.pathology.entity.TestResult;
import com.pathology.exception.BadRequestException;
import com.pathology.exception.ResourceNotFoundException;
import com.pathology.repository.TestOrderRepository;
import com.pathology.repository.TestResultRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

/**
 * Business logic for Module 3 - Result Entry.
 */
@Service
public class TestResultService {

    private final TestResultRepository testResultRepository;
    private final TestOrderRepository testOrderRepository;
    private final TestOrderService testOrderService;

    public TestResultService(TestResultRepository testResultRepository,
                             TestOrderRepository testOrderRepository,
                             TestOrderService testOrderService) {
        this.testResultRepository = testResultRepository;
        this.testOrderRepository = testOrderRepository;
        this.testOrderService = testOrderService;
    }

    /**
     * Saves the result and marks the order COMPLETED.
     * @Transactional: both changes are saved together, or neither is.
     */
    @Transactional
    public TestResult saveResult(ResultRequest request) {
        TestOrder order = testOrderService.getOrderById(request.orderId());

        if (TestOrder.COMPLETED.equals(order.getStatus())
                || testResultRepository.existsByTestOrderId(order.getId())) {
            throw new BadRequestException("Result already entered for order " + order.getOrderNumber());
        }

        TestResult result = new TestResult();
        result.setTestOrder(order);
        result.setResultValue(request.resultValue().trim());
        result.setTechnicianNotes(request.technicianNotes());
        result.setResultDate(LocalDateTime.now());
        TestResult saved = testResultRepository.save(result);

        order.setStatus(TestOrder.COMPLETED);
        testOrderRepository.save(order);

        return saved;
    }

    public TestResult getResultByOrderId(Long orderId) {
        return testResultRepository.findByTestOrderId(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("No result found for order id " + orderId));
    }
}
