package com.ems.employee_management_system.service.implementation;

import com.ems.employee_management_system.constants.AppConstants;
import com.ems.employee_management_system.dto.request.ForgotPasswordRequest;
import com.ems.employee_management_system.dto.request.LoginRequest;
import com.ems.employee_management_system.dto.request.RegisterRequest;
import com.ems.employee_management_system.dto.request.ResetPasswordRequest;
import com.ems.employee_management_system.dto.response.AuthResponse;
import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.entity.Role;
import com.ems.employee_management_system.entity.User;
import com.ems.employee_management_system.exception.DuplicateResourceException;
import com.ems.employee_management_system.exception.InvalidCredentialsException;
import com.ems.employee_management_system.exception.ResourceNotFoundException;
import com.ems.employee_management_system.exception.TokenExpiredException;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.repository.RoleRepository;
import com.ems.employee_management_system.repository.UserRepository;
import com.ems.employee_management_system.security.JwtTokenProvider;
import com.ems.employee_management_system.security.UserPrincipal;
import com.ems.employee_management_system.service.interfaces.AuthService;
import com.ems.employee_management_system.util.EmployeeCodeGenerator;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Handles authentication and account lifecycle operations: login,
 * registration, and forgot/reset password flows.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    @Override
    public AuthResponse login(LoginRequest request) {
        Authentication authentication;
        try {
            authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));
        } catch (Exception ex) {
            throw new InvalidCredentialsException("Invalid username or password");
        }

        SecurityContextHolder.getContext().setAuthentication(authentication);
        UserPrincipal principal = (UserPrincipal) authentication.getPrincipal();
        String token = jwtTokenProvider.generateToken(principal);

        Set<String> roles = principal.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toSet());

        log.info("User '{}' logged in successfully", principal.getUsername());

        return AuthResponse.builder()
                .accessToken(token)
                .tokenType("Bearer")
                .userId(principal.getId())
                .username(principal.getUsername())
                .email(principal.getEmail())
                .roles(roles)
                .build();
    }

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicateResourceException("Username '" + request.getUsername() + "' is already taken");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email '" + request.getEmail() + "' is already registered");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setAccountNonLocked(true);

        Set<Role> assignedRoles = new HashSet<>();
        Set<String> requestedRoles = request.getRoles();
        if (requestedRoles == null || requestedRoles.isEmpty()) {
            assignedRoles.add(getOrCreateRole(Role.RoleName.ROLE_EMPLOYEE));
        } else {
            for (String roleName : requestedRoles) {
                assignedRoles.add(getOrCreateRole(Role.RoleName.valueOf(roleName)));
            }
        }
        user.setRoles(assignedRoles);

        User saved = userRepository.save(user);
        log.info("New user registered: {}", saved.getUsername());

        // Also create a linked Employee profile so it shows up in MySQL and the UI correctly
        Employee employee = new Employee();
        String fullName = request.getUsername();
        String firstName = fullName;
        String lastName = "Employee";

        if (fullName.contains(" ")) {
            String[] parts = fullName.split(" ", 2);
            firstName = parts[0];
            lastName = parts[1];
        } else if (fullName.contains(".")) {
            String[] parts = fullName.split("\\.", 2);
            firstName = parts[0];
            lastName = parts[1];
        } else if (fullName.contains("_")) {
            String[] parts = fullName.split("_", 2);
            firstName = parts[0];
            lastName = parts[1];
        }

        employee.setFirstName(firstName);
        employee.setLastName(lastName);
        employee.setEmail(request.getEmail());
        employee.setUser(saved);
        
        long count = employeeRepository.count();
        employee.setEmployeeCode(EmployeeCodeGenerator.generate(count + 1));
        employee.setStatus(Employee.EmployeeStatus.ACTIVE);

        employeeRepository.save(employee);
        log.info("Linked Employee profile created for: {} with code {}", saved.getUsername(), employee.getEmployeeCode());

        Set<String> roleNames = saved.getRoles().stream()
                .map(r -> r.getName().name())
                .collect(Collectors.toSet());

        String token = jwtTokenProvider.generateToken(UserPrincipal.create(saved));

        return AuthResponse.builder()
                .accessToken(token)
                .tokenType("Bearer")
                .userId(saved.getId())
                .username(saved.getUsername())
                .email(saved.getEmail())
                .roles(roleNames)
                .build();
    }

    @Override
    @Transactional
    public void forgotPassword(ForgotPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", request.getEmail()));

        String token = UUID.randomUUID().toString();
        user.setPasswordResetToken(token);
        user.setPasswordResetTokenExpiry(LocalDateTime.now().plusMinutes(30));
        userRepository.save(user);

        // In production this token would be emailed to the user rather than logged.
        log.info("Password reset token generated for '{}': {}", user.getUsername(), token);
    }

    @Override
    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        User user = userRepository.findByPasswordResetToken(request.getToken())
                .orElseThrow(() -> new ResourceNotFoundException("Reset token not found or invalid"));

        if (user.getPasswordResetTokenExpiry() == null
                || user.getPasswordResetTokenExpiry().isBefore(LocalDateTime.now())) {
            throw new TokenExpiredException("Password reset token has expired. Please request a new one.");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.setPasswordResetToken(null);
        user.setPasswordResetTokenExpiry(null);
        userRepository.save(user);

        log.info("Password reset successfully for user '{}'", user.getUsername());
    }

    private Role getOrCreateRole(Role.RoleName roleName) {
        return roleRepository.findByName(roleName)
                .orElseGet(() -> {
                    Role role = new Role();
                    role.setName(roleName);
                    return roleRepository.save(role);
                });
    }
}
