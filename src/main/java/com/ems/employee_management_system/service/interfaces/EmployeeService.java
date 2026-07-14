package com.ems.employee_management_system.service.interfaces;

import com.ems.employee_management_system.dto.request.EmployeeRequest;
import com.ems.employee_management_system.dto.response.EmployeeResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import org.springframework.web.multipart.MultipartFile;

public interface EmployeeService {

    EmployeeResponse createEmployee(EmployeeRequest request);

    EmployeeResponse getEmployeeById(Long id);

    EmployeeResponse getEmployeeByCode(String employeeCode);

    PageResponse<EmployeeResponse> getAllEmployees(int page, int size, String sortBy, String direction);

    PageResponse<EmployeeResponse> searchEmployees(String keyword, Long departmentId, String status,
                                                    int page, int size, String sortBy, String direction);

    EmployeeResponse updateEmployee(Long id, EmployeeRequest request);

    void deleteEmployee(Long id);

    EmployeeResponse updateEmployeeStatus(Long id, String status);

    EmployeeResponse uploadProfilePhoto(Long id, MultipartFile file);
}
