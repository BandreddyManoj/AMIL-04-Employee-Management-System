package com.ems.employee_management_system.dto.response;

import com.ems.employee_management_system.entity.Employee;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeResponse {

    private Long id;
    private String employeeCode;
    private String firstName;
    private String lastName;
    private String fullName;
    private Employee.Gender gender;
    private LocalDate dateOfBirth;
    private String email;
    private String phone;
    private String address;
    private String city;
    private String state;
    private String country;
    private String pincode;
    private LocalDate joiningDate;
    private String designation;
    private Long departmentId;
    private String departmentName;
    private BigDecimal salary;
    private String bloodGroup;
    private String emergencyContact;
    private Double experience;
    private String qualification;
    private Employee.EmployeeStatus status;
    private String profilePhoto;
}
