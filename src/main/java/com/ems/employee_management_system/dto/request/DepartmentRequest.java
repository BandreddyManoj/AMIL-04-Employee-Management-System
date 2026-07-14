package com.ems.employee_management_system.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DepartmentRequest {

    @NotBlank(message = "Department name is required")
    private String departmentName;

    private String description;
    private String location;

    @PositiveOrZero(message = "Budget must be zero or positive")
    private BigDecimal budget;

    private Long managerId;
}
