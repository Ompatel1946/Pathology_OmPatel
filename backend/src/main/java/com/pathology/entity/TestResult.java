package com.pathology.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

/**
 * Module 3 - Result Entry. Table: test_result
 * Each order has at most one result (unique order_id).
 */
@Entity
@Table(name = "test_result")
public class TestResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "order_id", nullable = false, unique = true)
    private TestOrder testOrder;

    @Column(nullable = false)
    private String resultValue;     // text, e.g. "98 mg/dL" or "Negative"

    @Column(length = 500)
    private String technicianNotes;

    private LocalDateTime resultDate;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public TestOrder getTestOrder() { return testOrder; }
    public void setTestOrder(TestOrder testOrder) { this.testOrder = testOrder; }

    public String getResultValue() { return resultValue; }
    public void setResultValue(String resultValue) { this.resultValue = resultValue; }

    public String getTechnicianNotes() { return technicianNotes; }
    public void setTechnicianNotes(String technicianNotes) { this.technicianNotes = technicianNotes; }

    public LocalDateTime getResultDate() { return resultDate; }
    public void setResultDate(LocalDateTime resultDate) { this.resultDate = resultDate; }
}
