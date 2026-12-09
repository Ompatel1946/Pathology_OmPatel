package com.pathology.service;

import com.pathology.dto.OrderRequest;
import com.pathology.entity.TestMaster;
import com.pathology.entity.TestOrder;
import com.pathology.exception.ResourceNotFoundException;
import com.pathology.repository.TestOrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

/**
 * Business logic for Module 2 - Test Order.
 */
@Service
public class TestOrderService {

    private final TestOrderRepository testOrderRepository;
    private final TestMasterService testMasterService;

    public TestOrderService(TestOrderRepository testOrderRepository,
                            TestMasterService testMasterService) {
        this.testOrderRepository = testOrderRepository;
        this.testMasterService = testMasterService;
    }

    @Transactional
    public TestOrder createOrder(OrderRequest request) {
        TestMaster test = testMasterService.getTestById(request.testId());

        TestOrder order = new TestOrder();
        order.setPatientName(request.patientName().trim());
        order.setPhoneNumber(request.phoneNumber());
        order.setTest(test);
        order.setOrderDate(request.orderDate());
        order.setStatus(TestOrder.PENDING);           // default status

        // 1st save: the database gives us a unique id.
        order = testOrderRepository.save(order);

        // Build the order number from the id, e.g. ORD-20261209-0007.
        // The id is unique, so the order number is unique too.
        String datePart = request.orderDate().format(DateTimeFormatter.BASIC_ISO_DATE);
        order.setOrderNumber("ORD-" + datePart + "-" + String.format("%04d", order.getId()));

        // 2nd save happens automatically at the end of the @Transactional method,
        // but calling save() makes it obvious.
        return testOrderRepository.save(order);
    }

    public List<TestOrder> getTodaysOrders() {
        return testOrderRepository.findByOrderDateOrderByIdDesc(LocalDate.now());
    }

    /** status = PENDING or COMPLETED; null returns every order. */
    public List<TestOrder> getOrders(String status) {
        if (status == null || status.isBlank()) {
            return testOrderRepository.findAll();
        }
        return testOrderRepository.findByStatusOrderByIdDesc(status.toUpperCase());
    }

    public TestOrder getOrderById(Long id) {
        return testOrderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id " + id));
    }
}
