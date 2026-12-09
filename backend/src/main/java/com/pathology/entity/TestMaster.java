package com.pathology.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

/**
 * Module 1 - Test Master. Table: test_master
 */
@Entity
@Table(name = "test_master")
public class TestMaster {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Test name is required")
    @Column(nullable = false)
    private String testName;

    @NotBlank(message = "Test code is required")
    @Column(nullable = false, unique = true)
    private String testCode;

    @NotBlank(message = "Sample type is required")
    @Column(nullable = false)
    private String sampleType;

    @NotBlank(message = "Normal range is required")
    @Column(nullable = false)
    private String normalRange;     // free text, e.g. "70-110 mg/dL"

    @NotNull(message = "Price is required")
    @PositiveOrZero(message = "Price cannot be negative")
    @Column(nullable = false)
    private Double price;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTestName() { return testName; }
    public void setTestName(String testName) { this.testName = testName; }

    public String getTestCode() { return testCode; }
    public void setTestCode(String testCode) { this.testCode = testCode; }

    public String getSampleType() { return sampleType; }
    public void setSampleType(String sampleType) { this.sampleType = sampleType; }

    public String getNormalRange() { return normalRange; }
    public void setNormalRange(String normalRange) { this.normalRange = normalRange; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
}
