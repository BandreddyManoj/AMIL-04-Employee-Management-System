package com.ems.employee_management_system.exception;

/**
 * Thrown when a JWT or password-reset token has expired.
 * Mapped to HTTP 401 by {@link GlobalExceptionHandler}.
 */
public class TokenExpiredException extends RuntimeException {

    public TokenExpiredException(String message) {
        super(message);
    }
}
