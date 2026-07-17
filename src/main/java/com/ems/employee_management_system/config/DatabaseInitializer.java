package com.ems.employee_management_system.config;

import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.entity.Role;
import com.ems.employee_management_system.entity.User;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.repository.RoleRepository;
import com.ems.employee_management_system.repository.UserRepository;
import com.ems.employee_management_system.util.EmployeeCodeGenerator;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Set;

@Slf4j
@Component
@RequiredArgsConstructor
public class DatabaseInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        log.info("Checking database role configurations...");

        // Ensure roles exist
        Role adminRole = getOrCreateRole(Role.RoleName.ROLE_ADMIN);
        getOrCreateRole(Role.RoleName.ROLE_HR);
        getOrCreateRole(Role.RoleName.ROLE_EMPLOYEE);

        // Ensure default admin exists
        String adminEmail = "admin@gmail.com";
        if (!userRepository.existsByEmail(adminEmail)) {
            log.info("Default admin user not found. Creating default admin user (email: {}, password: 'admin')", adminEmail);
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode("admin"));
            admin.setAccountNonLocked(true);
            
            Set<Role> roles = new HashSet<>();
            roles.add(adminRole);
            admin.setRoles(roles);

            User savedAdmin = userRepository.save(admin);
            log.info("Default admin user created successfully.");

            // Create matching Employee profile
            Employee employee = new Employee();
            employee.setFirstName("Admin");
            employee.setLastName("User");
            employee.setEmail(adminEmail);
            employee.setDesignation("System Administrator");
            employee.setUser(savedAdmin);
            employee.setEmployeeCode(EmployeeCodeGenerator.generate(1));
            employee.setStatus(Employee.EmployeeStatus.ACTIVE);
            employeeRepository.save(employee);
            log.info("Default admin employee profile linked and saved.");
        } else {
            log.info("Default admin user already exists.");
        }
    }

    private Role getOrCreateRole(Role.RoleName roleName) {
        return roleRepository.findByName(roleName)
                .orElseGet(() -> {
                    Role role = new Role();
                    role.setName(roleName);
                    Role saved = roleRepository.save(role);
                    log.info("Seeded role: {}", roleName);
                    return saved;
                });
    }
}
