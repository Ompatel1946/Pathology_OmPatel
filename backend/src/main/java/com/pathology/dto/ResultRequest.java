package com.pathology.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/**
 * JSON body for POST /api/results.
 */
public record ResultRequest(

        @NotNull(message = "Please select an order")
        Long orderId,

        @NotBlank(message = "Result value is required")
        String resultValue,

        @Size(max = 500, message = "Technician notes can be at most 500 characters")
        String technicianNotes
) {
}
