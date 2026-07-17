package com.ems.employee_management_system.repository;

import com.ems.employee_management_system.entity.LeaveRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {

    Page<LeaveRequest> findByEmployeeId(Long employeeId, Pageable pageable);

    List<LeaveRequest> findByStatus(LeaveRequest.LeaveStatus status);

    long countByStatus(LeaveRequest.LeaveStatus status);
}
