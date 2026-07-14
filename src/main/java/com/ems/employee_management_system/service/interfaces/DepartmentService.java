package com.ems.employee_management_system.service.interfaces;

import com.ems.employee_management_system.dto.request.DepartmentRequest;
import com.ems.employee_management_system.dto.response.DepartmentResponse;

import java.util.List;

public interface DepartmentService {

    DepartmentResponse createDepartment(DepartmentRequest request);

    DepartmentResponse getDepartmentById(Long id);

    List<DepartmentResponse> getAllDepartments();

    DepartmentResponse updateDepartment(Long id, DepartmentRequest request);

    void deleteDepartment(Long id);

    DepartmentResponse assignManager(Long departmentId, Long employeeId);
}
