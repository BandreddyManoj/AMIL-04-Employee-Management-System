package com.ems.employee_management_system.dto.request;

import com.ems.employee_management_system.entity.Employee;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmployeeRequest {

    @NotBlank(message = "First name is required")
    @Size(max = 100, message = "First name must not exceed 100 characters")
    private String firstName;

    @NotBlank(message = "Last name is required")
    @Size(max = 100, message = "Last name must not exceed 100 characters")
    private String lastName;

    private Employee.Gender gender;

    @Past(message = "Date of birth must be in the past")
    private LocalDate dateOfBirth;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be a valid email address")
    private String email;

    @Pattern(regexp = "^[+]?[0-9]{7,15}$", message = "Phone number must be a valid number (7-15 digits)")
    private String phone;

    private String address;
    private String city;
    private String state;
    private String country;

    @Pattern(regexp = "^[0-9A-Za-z -]{3,10}$", message = "Pincode format is invalid")
    private String pincode;

    @NotNull(message = "Joining date is required")
    private LocalDate joiningDate;

    @NotBlank(message = "Designation is required")
    private String designation;

    @NotNull(message = "Department is required")
    private Long departmentId;

    @NotNull(message = "Salary is required")
    @PositiveOrZero(message = "Salary must be zero or positive")
    private BigDecimal salary;

    private String bloodGroup;

    @Pattern(regexp = "^[+]?[0-9]{7,15}$", message = "Emergency contact must be a valid number")
    private String emergencyContact;

    @PositiveOrZero(message = "Experience must be zero or positive")
    private Double experience;

    private String qualification;
    private Employee.EmployeeStatus status;
}
