package com.pathology.controller;

import com.pathology.dto.OrderRequest;
import com.pathology.entity.TestOrder;
import com.pathology.service.TestOrderService;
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
 * Module 2 - Test Order API.
 *   POST /api/orders                    create an order (status PENDING)
 *   GET  /api/orders/today              today's orders
 *   GET  /api/orders?status=PENDING     orders by status (used by Result Entry)
 */
@RestController
@RequestMapping("/api/orders")
public class TestOrderController {

    private final TestOrderService testOrderService;

    public TestOrderController(TestOrderService testOrderService) {
        this.testOrderService = testOrderService;
    }

    @PostMapping
    public ResponseEntity<TestOrder> createOrder(@Valid @RequestBody OrderRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(testOrderService.createOrder(request));
    }

    @GetMapping("/today")
    public List<TestOrder> getTodaysOrders() {
        return testOrderService.getTodaysOrders();
    }

    @GetMapping
    public List<TestOrder> getOrders(@RequestParam(required = false) String status) {
        return testOrderService.getOrders(status);
    }
}
