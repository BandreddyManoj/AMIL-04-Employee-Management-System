package com.ems.employee_management_system.service.interfaces;

import com.ems.employee_management_system.dto.response.AttendanceResponse;
import com.ems.employee_management_system.dto.response.PageResponse;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceService {
    AttendanceResponse clockIn(Long employeeId);
    AttendanceResponse clockOut(Long employeeId);
    PageResponse<AttendanceResponse> getMyAttendance(Long employeeId, int page, int size);
    List<AttendanceResponse> getTodayAttendance();
    PageResponse<AttendanceResponse> getEmployeeAttendance(Long employeeId, int page, int size);
}
