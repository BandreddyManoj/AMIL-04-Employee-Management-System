package com.ems.employee_management_system.util;

import com.ems.employee_management_system.constants.AppConstants;

/**
 * Generates unique, human-readable employee codes such as EMP-000123.
 */
public final class EmployeeCodeGenerator {

    private EmployeeCodeGenerator() {
    }

    public static String generate(long sequence) {
        return String.format("%s-%06d", AppConstants.EMPLOYEE_CODE_PREFIX, sequence);
    }
}
