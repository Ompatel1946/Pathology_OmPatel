package com.pathology;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.startsWith;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * End-to-end test of the whole workflow through the real REST APIs:
 * create test -> create order -> enter result -> order is COMPLETED.
 * Runs against an in-memory H2 database (src/test/resources/application.properties).
 */
@SpringBootTest
@AutoConfigureMockMvc
class WorkflowTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void fullWorkflowFromTestCreationToCompletedResult() throws Exception {
        String today = LocalDate.now().toString();

        // ---------- Module 1: Test Master ----------
        String testJson = """
                {"testName":"Blood Sugar Fasting","testCode":"fbs","sampleType":"Blood",
                 "normalRange":"70-110 mg/dL","price":150}
                """;
        String testResponse = mockMvc.perform(post("/api/tests")
                        .contentType(MediaType.APPLICATION_JSON).content(testJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.testCode").value("FBS"))
                .andReturn().getResponse().getContentAsString();
        Integer testId = JsonPath.read(testResponse, "$.id");

        // duplicate code is rejected
        mockMvc.perform(post("/api/tests").contentType(MediaType.APPLICATION_JSON).content(testJson))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Test code FBS already exists"));

        // missing fields are rejected
        mockMvc.perform(post("/api/tests").contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isBadRequest());

        // search by name (case-insensitive, partial)
        mockMvc.perform(get("/api/tests").param("name", "sugar"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));
        mockMvc.perform(get("/api/tests").param("name", "thyroid"))
                .andExpect(jsonPath("$", hasSize(0)));

        // ---------- Module 2: Test Order ----------
        String orderJson = """
                {"patientName":"Ravi Kumar","phoneNumber":"9876543210","testId":%d,"orderDate":"%s"}
                """.formatted(testId, today);
        String orderResponse = mockMvc.perform(post("/api/orders")
                        .contentType(MediaType.APPLICATION_JSON).content(orderJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andExpect(jsonPath("$.orderNumber").value(startsWith("ORD-")))
                .andExpect(jsonPath("$.test.testName").value("Blood Sugar Fasting"))
                .andReturn().getResponse().getContentAsString();
        Integer orderId = JsonPath.read(orderResponse, "$.id");

        // invalid phone number is rejected
        mockMvc.perform(post("/api/orders").contentType(MediaType.APPLICATION_JSON)
                        .content(orderJson.replace("9876543210", "12345")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Phone number must be 10 digits"));

        // unknown test is rejected
        mockMvc.perform(post("/api/orders").contentType(MediaType.APPLICATION_JSON)
                        .content(orderJson.replace("\"testId\":" + testId, "\"testId\":9999")))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/api/orders/today"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));
        mockMvc.perform(get("/api/orders").param("status", "PENDING"))
                .andExpect(jsonPath("$", hasSize(1)));

        // ---------- Module 3: Result Entry ----------
        String resultJson = """
                {"orderId":%d,"resultValue":"98 mg/dL","technicianNotes":"Sample fine"}
                """.formatted(orderId);
        mockMvc.perform(post("/api/results").contentType(MediaType.APPLICATION_JSON).content(resultJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.resultValue").value("98 mg/dL"))
                .andExpect(jsonPath("$.testOrder.status").value("COMPLETED"));

        // a second result for the same order is rejected
        mockMvc.perform(post("/api/results").contentType(MediaType.APPLICATION_JSON).content(resultJson))
                .andExpect(status().isBadRequest());

        // the order is now COMPLETED and its result can be viewed
        mockMvc.perform(get("/api/orders").param("status", "PENDING"))
                .andExpect(jsonPath("$", hasSize(0)));
        mockMvc.perform(get("/api/orders").param("status", "COMPLETED"))
                .andExpect(jsonPath("$", hasSize(1)));
        mockMvc.perform(get("/api/results/order/" + orderId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.technicianNotes").value("Sample fine"))
                .andExpect(jsonPath("$.testOrder.patientName").value("Ravi Kumar"));
    }
}
