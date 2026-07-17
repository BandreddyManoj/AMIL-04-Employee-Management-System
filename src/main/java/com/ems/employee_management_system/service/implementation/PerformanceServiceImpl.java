package com.ems.employee_management_system.service.implementation;

import com.ems.employee_management_system.dto.request.PerformanceReviewRequest;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.dto.response.PerformanceReviewResponse;
import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.entity.PerformanceReview;
import com.ems.employee_management_system.exception.ResourceNotFoundException;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.repository.PerformanceReviewRepository;
import com.ems.employee_management_system.service.interfaces.PerformanceService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class PerformanceServiceImpl implements PerformanceService {

    private final PerformanceReviewRepository reviewRepository;
    private final EmployeeRepository employeeRepository;

    @Override
    public PerformanceReviewResponse submitReview(Long reviewerEmployeeId, PerformanceReviewRequest request) {
        Employee employee = findEmployee(request.getEmployeeId());
        Employee reviewer = findEmployee(reviewerEmployeeId);

        PerformanceReview review = new PerformanceReview();
        review.setEmployee(employee);
        review.setReviewer(reviewer);
        review.setReviewDate(request.getReviewDate());
        review.setRating(request.getRating());
        review.setFeedback(request.getFeedback());
        review.setGoals(request.getGoals());

        PerformanceReview saved = reviewRepository.save(review);
        log.info("Performance review submitted for {} by {}", employee.getFullName(), reviewer.getFullName());
        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<PerformanceReviewResponse> getMyReviews(Long employeeId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "reviewDate"));
        return PageResponse.from(reviewRepository.findByEmployeeId(employeeId, pageable).map(this::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<PerformanceReviewResponse> getEmployeeReviews(Long employeeId, int page, int size) {
        return getMyReviews(employeeId, page, size);
    }

    private Employee findEmployee(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", id));
    }

    private PerformanceReviewResponse toResponse(PerformanceReview r) {
        return PerformanceReviewResponse.builder()
                .id(r.getId())
                .employeeId(r.getEmployee().getId())
                .employeeName(r.getEmployee().getFullName())
                .reviewerId(r.getReviewer().getId())
                .reviewerName(r.getReviewer().getFullName())
                .reviewDate(r.getReviewDate())
                .rating(r.getRating())
                .feedback(r.getFeedback())
                .goals(r.getGoals())
                .build();
    }
}
