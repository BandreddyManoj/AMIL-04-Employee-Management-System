package com.ems.employee_management_system.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DepartmentResponse {

    private Long id;
    private String departmentName;
    private String description;
    private String location;
    private BigDecimal budget;
    private Long managerId;
    private String managerName;
    private int employeeCount;
}
