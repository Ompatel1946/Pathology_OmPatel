package com.pathology.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

import java.time.LocalDate;

/**
 * JSON body for POST /api/orders.
 * The client sends only the test id; order number and status are set by the server.
 */
public record OrderRequest(

        @NotBlank(message = "Patient name is required")
        String patientName,

        @NotBlank(message = "Phone number is required")
        @Pattern(regexp = "[0-9]{10}", message = "Phone number must be 10 digits")
        String phoneNumber,

        @NotNull(message = "Please select a test")
        Long testId,

        @NotNull(message = "Order date is required")
        LocalDate orderDate
) {
}
