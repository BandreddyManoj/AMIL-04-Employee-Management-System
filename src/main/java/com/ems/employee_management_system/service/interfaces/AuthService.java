package com.ems.employee_management_system.service.interfaces;

import com.ems.employee_management_system.dto.request.ForgotPasswordRequest;
import com.ems.employee_management_system.dto.request.LoginRequest;
import com.ems.employee_management_system.dto.request.RegisterRequest;
import com.ems.employee_management_system.dto.request.ResetPasswordRequest;
import com.ems.employee_management_system.dto.response.AuthResponse;

public interface AuthService {

    AuthResponse login(LoginRequest request);

    AuthResponse register(RegisterRequest request);

    void forgotPassword(ForgotPasswordRequest request);

    void resetPassword(ResetPasswordRequest request);
}
