package com.ems.employee_management_system.mapper;

import com.ems.employee_management_system.dto.request.DepartmentRequest;
import com.ems.employee_management_system.dto.response.DepartmentResponse;
import com.ems.employee_management_system.entity.Department;
import com.ems.employee_management_system.entity.Employee;
import org.springframework.stereotype.Component;

/**
 * Converts between {@link Department} entities and their DTO representations.
 */
@Component
public class DepartmentMapper {

    public Department toEntity(DepartmentRequest request, Employee manager) {
        Department department = new Department();
        applyToEntity(department, request, manager);
        return department;
    }

    public void applyToEntity(Department department, DepartmentRequest request, Employee manager) {
        department.setDepartmentName(request.getDepartmentName());
        department.setDescription(request.getDescription());
        department.setLocation(request.getLocation());
        department.setBudget(request.getBudget());
        department.setManager(manager);
    }

    public DepartmentResponse toResponse(Department department) {
        return DepartmentResponse.builder()
                .id(department.getId())
                .departmentName(department.getDepartmentName())
                .description(department.getDescription())
                .location(department.getLocation())
                .budget(department.getBudget())
                .managerId(department.getManager() != null ? department.getManager().getId() : null)
                .managerName(department.getManager() != null ? department.getManager().getFullName() : null)
                .employeeCount(department.getEmployeeCount())
                .build();
    }
}
