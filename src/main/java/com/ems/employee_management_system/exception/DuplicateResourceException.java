package com.ems.employee_management_system.exception;

/**
 * Thrown when attempting to create a resource that violates a uniqueness
 * constraint (e.g. duplicate email, username, or employee code).
 * Mapped to HTTP 409 by {@link GlobalExceptionHandler}.
 */
public class DuplicateResourceException extends RuntimeException {

    public DuplicateResourceException(String message) {
        super(message);
    }
}
