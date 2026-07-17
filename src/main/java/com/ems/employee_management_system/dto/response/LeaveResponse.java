package com.ems.employee_management_system.dto.response;

import com.ems.employee_management_system.entity.LeaveRequest.LeaveStatus;
import com.ems.employee_management_system.entity.LeaveRequest.LeaveType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LeaveResponse {
    private Long id;
    private Long employeeId;
    private String employeeName;
    private LeaveType leaveType;
    private LocalDate startDate;
    private LocalDate endDate;
    private String reason;
    private LeaveStatus status;
    private Long approvedById;
    private String approvedByName;
    private String rejectionReason;
}
