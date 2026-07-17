package com.ems.employee_management_system.repository;

import com.ems.employee_management_system.entity.PerformanceReview;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PerformanceReviewRepository extends JpaRepository<PerformanceReview, Long> {

    Page<PerformanceReview> findByEmployeeId(Long employeeId, Pageable pageable);
}
