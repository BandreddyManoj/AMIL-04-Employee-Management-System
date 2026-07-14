package com.ems.employee_management_system.constants;

/**
 * Centralized application constants to avoid magic strings/numbers
 * scattered across the codebase.
 */
public final class AppConstants {

    private AppConstants() {
        // prevent instantiation
    }

    // Roles
    public static final String ROLE_ADMIN = "ROLE_ADMIN";
    public static final String ROLE_HR = "ROLE_HR";
    public static final String ROLE_EMPLOYEE = "ROLE_EMPLOYEE";

    // JWT
    public static final String AUTH_HEADER = "Authorization";
    public static final String TOKEN_PREFIX = "Bearer ";

    // Employee code
    public static final String EMPLOYEE_CODE_PREFIX = "EMP";

    // Pagination defaults
    public static final String DEFAULT_PAGE_NUMBER = "0";
    public static final String DEFAULT_PAGE_SIZE = "10";
    public static final String DEFAULT_SORT_BY = "id";
    public static final String DEFAULT_SORT_DIRECTION = "asc";

    // Status
    public static final String STATUS_ACTIVE = "ACTIVE";
    public static final String STATUS_INACTIVE = "INACTIVE";
    public static final String STATUS_TERMINATED = "TERMINATED";
    public static final String STATUS_ON_LEAVE = "ON_LEAVE";
}
