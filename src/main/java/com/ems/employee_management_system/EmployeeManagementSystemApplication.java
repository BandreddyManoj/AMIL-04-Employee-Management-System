package com.ems.employee_management_system;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

/**
 * Entry point for the Employee Management System application.
 *
 * <p>This is a Spring Boot REST API backend that exposes endpoints for
 * managing employees, departments, attendance, leave, payroll, projects,
 * tasks and related HR operations, secured using JWT based authentication
 * with role based authorization (ADMIN, HR, EMPLOYEE).</p>
 *
 * @author EMS Engineering Team
 */
@SpringBootApplication
@ConfigurationPropertiesScan
public class EmployeeManagementSystemApplication {

    public static void main(String[] args) {
        SpringApplication.run(EmployeeManagementSystemApplication.class, args);
    }
}
