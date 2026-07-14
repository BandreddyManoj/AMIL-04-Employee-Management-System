package com.ems.employee_management_system.exception;

/**
 * Thrown on authentication failure (bad username/password).
 * Mapped to HTTP 401 by {@link GlobalExceptionHandler}.
 */
public class InvalidCredentialsException extends RuntimeException {

    public InvalidCredentialsException(String message) {
        super(message);
    }
}
