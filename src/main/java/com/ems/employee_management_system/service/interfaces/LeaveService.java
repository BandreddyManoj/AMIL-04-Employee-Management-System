package com.ems.employee_management_system.service.interfaces;

import com.ems.employee_management_system.dto.request.LeaveApprovalDto;
import com.ems.employee_management_system.dto.request.LeaveRequestDto;
import com.ems.employee_management_system.dto.response.LeaveResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.entity.LeaveRequest.LeaveStatus;

import java.util.List;

public interface LeaveService {
    LeaveResponse applyLeave(Long employeeId, LeaveRequestDto request);
    PageResponse<LeaveResponse> getMyLeaves(Long employeeId, int page, int size);
    List<LeaveResponse> getPendingLeaves();
    LeaveResponse approveOrRejectLeave(Long leaveId, Long reviewerEmployeeId, LeaveApprovalDto dto);
}
