package com.ems.employee_management_system.service.interfaces;

import com.ems.employee_management_system.dto.request.PerformanceReviewRequest;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.dto.response.PerformanceReviewResponse;

public interface PerformanceService {
    PerformanceReviewResponse submitReview(Long reviewerEmployeeId, PerformanceReviewRequest request);
    PageResponse<PerformanceReviewResponse> getMyReviews(Long employeeId, int page, int size);
    PageResponse<PerformanceReviewResponse> getEmployeeReviews(Long employeeId, int page, int size);
}
