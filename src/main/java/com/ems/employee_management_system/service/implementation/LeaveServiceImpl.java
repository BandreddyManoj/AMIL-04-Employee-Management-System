package com.ems.employee_management_system.service.implementation;

import com.ems.employee_management_system.dto.request.LeaveApprovalDto;
import com.ems.employee_management_system.dto.request.LeaveRequestDto;
import com.ems.employee_management_system.dto.response.LeaveResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.entity.LeaveRequest;
import com.ems.employee_management_system.entity.LeaveRequest.LeaveStatus;
import com.ems.employee_management_system.exception.ResourceNotFoundException;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.repository.LeaveRequestRepository;
import com.ems.employee_management_system.service.interfaces.LeaveService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class LeaveServiceImpl implements LeaveService {

    private final LeaveRequestRepository leaveRepository;
    private final EmployeeRepository employeeRepository;

    @Override
    public LeaveResponse applyLeave(Long employeeId, LeaveRequestDto request) {
        Employee employee = findEmployee(employeeId);

        if (request.getEndDate().isBefore(request.getStartDate())) {
            throw new IllegalArgumentException("End date must be after or equal to start date");
        }

        LeaveRequest leave = new LeaveRequest();
        leave.setEmployee(employee);
        leave.setLeaveType(request.getLeaveType());
        leave.setStartDate(request.getStartDate());
        leave.setEndDate(request.getEndDate());
        leave.setReason(request.getReason());
        leave.setStatus(LeaveStatus.PENDING);

        LeaveRequest saved = leaveRepository.save(leave);
        log.info("Leave request submitted by employee: {}", employee.getFullName());
        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<LeaveResponse> getMyLeaves(Long employeeId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdDate"));
        return PageResponse.from(leaveRepository.findByEmployeeId(employeeId, pageable).map(this::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeaveResponse> getPendingLeaves() {
        return leaveRepository.findByStatus(LeaveStatus.PENDING).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    public LeaveResponse approveOrRejectLeave(Long leaveId, Long reviewerEmployeeId, LeaveApprovalDto dto) {
        LeaveRequest leave = leaveRepository.findById(leaveId)
                .orElseThrow(() -> new ResourceNotFoundException("LeaveRequest", "id", leaveId));
        Employee reviewer = findEmployee(reviewerEmployeeId);

        if (dto.getApproved()) {
            leave.setStatus(LeaveStatus.APPROVED);
            leave.setApprovedBy(reviewer);
            log.info("Leave {} approved by {}", leaveId, reviewer.getFullName());
        } else {
            leave.setStatus(LeaveStatus.REJECTED);
            leave.setApprovedBy(reviewer);
            leave.setRejectionReason(dto.getRejectionReason());
            log.info("Leave {} rejected by {}", leaveId, reviewer.getFullName());
        }

        return toResponse(leaveRepository.save(leave));
    }

    private Employee findEmployee(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", id));
    }

    private LeaveResponse toResponse(LeaveRequest l) {
        return LeaveResponse.builder()
                .id(l.getId())
                .employeeId(l.getEmployee().getId())
                .employeeName(l.getEmployee().getFullName())
                .leaveType(l.getLeaveType())
                .startDate(l.getStartDate())
                .endDate(l.getEndDate())
                .reason(l.getReason())
                .status(l.getStatus())
                .approvedById(l.getApprovedBy() != null ? l.getApprovedBy().getId() : null)
                .approvedByName(l.getApprovedBy() != null ? l.getApprovedBy().getFullName() : null)
                .rejectionReason(l.getRejectionReason())
                .build();
    }
}
