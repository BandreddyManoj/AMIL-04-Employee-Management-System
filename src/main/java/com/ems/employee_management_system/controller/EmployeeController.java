package com.ems.employee_management_system.controller;

import com.ems.employee_management_system.constants.AppConstants;
import com.ems.employee_management_system.dto.request.EmployeeRequest;
import com.ems.employee_management_system.dto.response.ApiResponse;
import com.ems.employee_management_system.dto.response.EmployeeResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.service.interfaces.EmployeeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

/**
 * REST endpoints for employee registration, retrieval, update, search,
 * status changes, and profile photo upload.
 */
@Tag(name = "Employees", description = "Employee registration, search, and profile management")
@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class EmployeeController {

    private final EmployeeService employeeService;

    @Operation(summary = "Register a new employee")
    @PostMapping
    public ResponseEntity<ApiResponse<EmployeeResponse>> createEmployee(@Valid @RequestBody EmployeeRequest request) {
        EmployeeResponse response = employeeService.createEmployee(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Employee created successfully", response));
    }

    @Operation(summary = "Get an employee by internal ID")
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<EmployeeResponse>> getEmployeeById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Employee retrieved successfully", employeeService.getEmployeeById(id)));
    }

    @Operation(summary = "Get an employee by employee code")
    @GetMapping("/code/{employeeCode}")
    public ResponseEntity<ApiResponse<EmployeeResponse>> getEmployeeByCode(@PathVariable String employeeCode) {
        return ResponseEntity.ok(ApiResponse.success("Employee retrieved successfully", employeeService.getEmployeeByCode(employeeCode)));
    }

    @Operation(summary = "List all employees with pagination and sorting")
    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<EmployeeResponse>>> getAllEmployees(
            @RequestParam(defaultValue = AppConstants.DEFAULT_PAGE_NUMBER) int page,
            @RequestParam(defaultValue = AppConstants.DEFAULT_PAGE_SIZE) int size,
            @RequestParam(defaultValue = AppConstants.DEFAULT_SORT_BY) String sortBy,
            @RequestParam(defaultValue = AppConstants.DEFAULT_SORT_DIRECTION) String direction) {
        return ResponseEntity.ok(ApiResponse.success("Employees retrieved successfully",
                employeeService.getAllEmployees(page, size, sortBy, direction)));
    }

    @Operation(summary = "Search employees by keyword, department, and status")
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<PageResponse<EmployeeResponse>>> searchEmployees(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long departmentId,
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = AppConstants.DEFAULT_PAGE_NUMBER) int page,
            @RequestParam(defaultValue = AppConstants.DEFAULT_PAGE_SIZE) int size,
            @RequestParam(defaultValue = AppConstants.DEFAULT_SORT_BY) String sortBy,
            @RequestParam(defaultValue = AppConstants.DEFAULT_SORT_DIRECTION) String direction) {
        return ResponseEntity.ok(ApiResponse.success("Search results retrieved successfully",
                employeeService.searchEmployees(keyword, departmentId, status, page, size, sortBy, direction)));
    }

    @Operation(summary = "Update an existing employee's details")
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<EmployeeResponse>> updateEmployee(@PathVariable Long id,
                                                                         @Valid @RequestBody EmployeeRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Employee updated successfully", employeeService.updateEmployee(id, request)));
    }

    @Operation(summary = "Soft-delete (deactivate) an employee")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
        return ResponseEntity.ok(ApiResponse.success("Employee deleted successfully"));
    }

    @Operation(summary = "Update an employee's status (ACTIVE, INACTIVE, ON_LEAVE, TERMINATED)")
    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<EmployeeResponse>> updateStatus(@PathVariable Long id,
                                                                       @RequestParam String status) {
        return ResponseEntity.ok(ApiResponse.success("Employee status updated successfully",
                employeeService.updateEmployeeStatus(id, status)));
    }

    @Operation(summary = "Upload or replace an employee's profile photo")
    @PostMapping(value = "/{id}/photo")
    public ResponseEntity<ApiResponse<EmployeeResponse>> uploadPhoto(@PathVariable Long id,
                                                                      @RequestPart("file") MultipartFile file) {
        return ResponseEntity.ok(ApiResponse.success("Profile photo uploaded successfully",
                employeeService.uploadProfilePhoto(id, file)));
    }
}
