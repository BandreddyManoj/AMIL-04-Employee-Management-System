package com.ems.employee_management_system.mapper;

import com.ems.employee_management_system.dto.request.EmployeeRequest;
import com.ems.employee_management_system.dto.response.EmployeeResponse;
import com.ems.employee_management_system.entity.Department;
import com.ems.employee_management_system.entity.Employee;
import org.springframework.stereotype.Component;

/**
 * Converts between {@link Employee} entities and their DTO representations.
 */
@Component
public class EmployeeMapper {

    public Employee toEntity(EmployeeRequest request, Department department) {
        Employee employee = new Employee();
        applyToEntity(employee, request, department);
        return employee;
    }

    public void applyToEntity(Employee employee, EmployeeRequest request, Department department) {
        employee.setFirstName(request.getFirstName());
        employee.setLastName(request.getLastName());
        employee.setGender(request.getGender());
        employee.setDateOfBirth(request.getDateOfBirth());
        employee.setEmail(request.getEmail());
        employee.setPhone(request.getPhone());
        employee.setAddress(request.getAddress());
        employee.setCity(request.getCity());
        employee.setState(request.getState());
        employee.setCountry(request.getCountry());
        employee.setPincode(request.getPincode());
        employee.setJoiningDate(request.getJoiningDate());
        employee.setDesignation(request.getDesignation());
        employee.setDepartment(department);
        employee.setSalary(request.getSalary());
        employee.setBloodGroup(request.getBloodGroup());
        employee.setEmergencyContact(request.getEmergencyContact());
        employee.setExperience(request.getExperience());
        employee.setQualification(request.getQualification());
        if (request.getStatus() != null) {
            employee.setStatus(request.getStatus());
        }
    }

    public EmployeeResponse toResponse(Employee employee) {
        return EmployeeResponse.builder()
                .id(employee.getId())
                .employeeCode(employee.getEmployeeCode())
                .firstName(employee.getFirstName())
                .lastName(employee.getLastName())
                .fullName(employee.getFullName())
                .gender(employee.getGender())
                .dateOfBirth(employee.getDateOfBirth())
                .email(employee.getEmail())
                .phone(employee.getPhone())
                .address(employee.getAddress())
                .city(employee.getCity())
                .state(employee.getState())
                .country(employee.getCountry())
                .pincode(employee.getPincode())
                .joiningDate(employee.getJoiningDate())
                .designation(employee.getDesignation())
                .departmentId(employee.getDepartment() != null ? employee.getDepartment().getId() : null)
                .departmentName(employee.getDepartment() != null ? employee.getDepartment().getDepartmentName() : null)
                .salary(employee.getSalary())
                .bloodGroup(employee.getBloodGroup())
                .emergencyContact(employee.getEmergencyContact())
                .experience(employee.getExperience())
                .qualification(employee.getQualification())
                .status(employee.getStatus())
                .profilePhoto(employee.getProfilePhoto())
                .build();
    }
}
