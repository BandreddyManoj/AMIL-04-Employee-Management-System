package com.ems.employee_management_system.controller;

import com.ems.employee_management_system.dto.request.PerformanceReviewRequest;
import com.ems.employee_management_system.dto.response.ApiResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.dto.response.PerformanceReviewResponse;
import com.ems.employee_management_system.security.UserPrincipal;
import com.ems.employee_management_system.service.interfaces.PerformanceService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Performance", description = "Performance review submission and retrieval")
@RestController
@RequestMapping("/api/performance")
@RequiredArgsConstructor
public class PerformanceController {

    private final PerformanceService performanceService;

    @Operation(summary = "Submit a performance review (Admin/HR)")
    @PostMapping
    public ResponseEntity<ApiResponse<PerformanceReviewResponse>> submitReview(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody PerformanceReviewRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Review submitted",
                performanceService.submitReview(principal.getId(), request)));
    }

    @Operation(summary = "View my performance reviews")
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<PageResponse<PerformanceReviewResponse>>> myReviews(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Reviews retrieved",
                performanceService.getMyReviews(principal.getId(), page, size)));
    }

    @Operation(summary = "View reviews for a specific employee (Admin/HR)")
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<ApiResponse<PageResponse<PerformanceReviewResponse>>> employeeReviews(
            @PathVariable Long employeeId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Reviews retrieved",
                performanceService.getEmployeeReviews(employeeId, page, size)));
    }
}
