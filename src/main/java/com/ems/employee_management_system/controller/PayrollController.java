package com.ems.employee_management_system.controller;

import com.ems.employee_management_system.dto.request.PayrollRequest;
import com.ems.employee_management_system.dto.response.ApiResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.dto.response.PayrollResponse;
import com.ems.employee_management_system.security.UserPrincipal;
import com.ems.employee_management_system.service.interfaces.PayrollService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Payroll", description = "Payroll processing, payslip download and Excel export")
@RestController
@RequestMapping("/api/payroll")
@RequiredArgsConstructor
public class PayrollController {

    private final PayrollService payrollService;

    @Operation(summary = "Process payroll for an employee (Admin/HR)")
    @PostMapping("/run")
    public ResponseEntity<ApiResponse<PayrollResponse>> run(@Valid @RequestBody PayrollRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                ApiResponse.success("Payroll processed successfully", payrollService.processPayroll(request)));
    }

    @Operation(summary = "View my payroll history")
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<PageResponse<PayrollResponse>>> myPayroll(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Payroll records retrieved",
                payrollService.getMyPayroll(principal.getId(), page, size)));
    }

    @Operation(summary = "Payroll history for a specific employee (Admin/HR)")
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<ApiResponse<PageResponse<PayrollResponse>>> employeePayroll(
            @PathVariable Long employeeId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Payroll records retrieved",
                payrollService.getEmployeePayroll(employeeId, page, size)));
    }

    @Operation(summary = "Download payslip as PDF")
    @GetMapping("/{id}/payslip")
    public void downloadPayslip(@PathVariable Long id, HttpServletResponse response) {
        payrollService.downloadPayslip(id, response);
    }

    @Operation(summary = "Export all payroll to Excel (Admin/HR)")
    @GetMapping("/export/excel")
    public void exportExcel(HttpServletResponse response) {
        payrollService.exportPayrollExcel(response);
    }
}
