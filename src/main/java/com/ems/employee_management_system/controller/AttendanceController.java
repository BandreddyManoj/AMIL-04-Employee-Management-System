package com.ems.employee_management_system.controller;

import com.ems.employee_management_system.dto.response.AttendanceResponse;
import com.ems.employee_management_system.dto.response.ApiResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.security.UserPrincipal;
import com.ems.employee_management_system.service.interfaces.AttendanceService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "Attendance", description = "Clock-in, clock-out and attendance history")
@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    @Operation(summary = "Clock in for the current day")
    @PostMapping("/check-in")
    public ResponseEntity<ApiResponse<AttendanceResponse>> checkIn(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(ApiResponse.success("Clocked in successfully",
                attendanceService.clockIn(principal.getId())));
    }

    @Operation(summary = "Clock out and calculate work hours")
    @PostMapping("/check-out")
    public ResponseEntity<ApiResponse<AttendanceResponse>> checkOut(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(ApiResponse.success("Clocked out successfully",
                attendanceService.clockOut(principal.getId())));
    }

    @Operation(summary = "View my attendance history")
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<PageResponse<AttendanceResponse>>> myAttendance(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(ApiResponse.success("Attendance retrieved",
                attendanceService.getMyAttendance(principal.getId(), page, size)));
    }

    @Operation(summary = "Today's attendance for all employees (Admin/HR)")
    @GetMapping("/today")
    public ResponseEntity<ApiResponse<List<AttendanceResponse>>> todayAttendance() {
        return ResponseEntity.ok(ApiResponse.success("Today's attendance retrieved",
                attendanceService.getTodayAttendance()));
    }

    @Operation(summary = "Attendance log for a specific employee (Admin/HR)")
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<ApiResponse<PageResponse<AttendanceResponse>>> employeeAttendance(
            @PathVariable Long employeeId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(ApiResponse.success("Attendance retrieved",
                attendanceService.getEmployeeAttendance(employeeId, page, size)));
    }
}
