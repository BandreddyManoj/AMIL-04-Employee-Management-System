package com.ems.employee_management_system.controller;

import com.ems.employee_management_system.dto.response.ApiResponse;
import com.ems.employee_management_system.dto.response.DashboardStatsResponse;
import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.exception.ResourceNotFoundException;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.service.interfaces.DashboardService;
import com.ems.employee_management_system.util.QrCodeUtil;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Dashboard & Reports", description = "Dashboard statistics, Excel exports, and QR/ID card generation")
@RestController
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;
    private final EmployeeRepository employeeRepository;

    @Operation(summary = "Dashboard statistics overview")
    @GetMapping("/api/dashboard/stats")
    public ResponseEntity<ApiResponse<DashboardStatsResponse>> stats() {
        return ResponseEntity.ok(ApiResponse.success("Stats retrieved", dashboardService.getStats()));
    }

    @Operation(summary = "Export employees to Excel")
    @GetMapping("/api/reports/employees/excel")
    public void exportEmployeesExcel(HttpServletResponse response) {
        dashboardService.exportEmployeesExcel(response);
    }

    @Operation(summary = "Generate QR code for employee (PNG)")
    @GetMapping(value = "/api/employees/{id}/qr", produces = MediaType.IMAGE_PNG_VALUE)
    public byte[] generateQrCode(@PathVariable Long id) {
        Employee emp = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", id));
        String content = "EMP:" + emp.getEmployeeCode() + "|NAME:" + emp.getFullName()
                + "|EMAIL:" + emp.getEmail() + "|DEPT:" + (emp.getDepartment() != null ? emp.getDepartment().getDepartmentName() : "N/A");
        return QrCodeUtil.generateQrPng(content, 300, 300);
    }
}
