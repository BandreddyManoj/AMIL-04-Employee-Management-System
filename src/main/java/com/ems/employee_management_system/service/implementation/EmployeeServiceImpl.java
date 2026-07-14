package com.ems.employee_management_system.service.implementation;

import com.ems.employee_management_system.dto.request.EmployeeRequest;
import com.ems.employee_management_system.dto.response.EmployeeResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.entity.Department;
import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.exception.DuplicateResourceException;
import com.ems.employee_management_system.exception.ResourceNotFoundException;
import com.ems.employee_management_system.mapper.EmployeeMapper;
import com.ems.employee_management_system.repository.DepartmentRepository;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.service.interfaces.EmployeeService;
import com.ems.employee_management_system.util.EmployeeCodeGenerator;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * Business logic for employee registration, retrieval, update, search,
 * status management, and profile photo upload.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final EmployeeMapper employeeMapper;

    @Value("${app.upload.dir}")
    private String uploadDir;

    @Override
    public EmployeeResponse createEmployee(EmployeeRequest request) {
        if (employeeRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Employee with email '" + request.getEmail() + "' already exists");
        }

        Department department = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department", "id", request.getDepartmentId()));

        Employee employee = employeeMapper.toEntity(request, department);
        employee.setEmployeeCode(EmployeeCodeGenerator.generate(nextSequence()));

        Employee saved = employeeRepository.save(employee);
        log.info("Employee created: {} ({})", saved.getFullName(), saved.getEmployeeCode());
        return employeeMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public EmployeeResponse getEmployeeById(Long id) {
        return employeeMapper.toResponse(findEmployeeOrThrow(id));
    }

    @Override
    @Transactional(readOnly = true)
    public EmployeeResponse getEmployeeByCode(String employeeCode) {
        Employee employee = employeeRepository.findByEmployeeCode(employeeCode)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "employeeCode", employeeCode));
        return employeeMapper.toResponse(employee);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<EmployeeResponse> getAllEmployees(int page, int size, String sortBy, String direction) {
        Pageable pageable = buildPageable(page, size, sortBy, direction);
        Page<Employee> employeePage = employeeRepository.findAll(pageable);
        return PageResponse.from(employeePage.map(employeeMapper::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<EmployeeResponse> searchEmployees(String keyword, Long departmentId, String status,
                                                           int page, int size, String sortBy, String direction) {
        Pageable pageable = buildPageable(page, size, sortBy, direction);

        Specification<Employee> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (StringUtils.hasText(keyword)) {
                String likePattern = "%" + keyword.toLowerCase() + "%";
                Predicate namePredicate = cb.or(
                        cb.like(cb.lower(root.get("firstName")), likePattern),
                        cb.like(cb.lower(root.get("lastName")), likePattern),
                        cb.like(cb.lower(root.get("email")), likePattern),
                        cb.like(cb.lower(root.get("employeeCode")), likePattern),
                        cb.like(cb.lower(root.get("designation")), likePattern)
                );
                predicates.add(namePredicate);
            }

            if (departmentId != null) {
                predicates.add(cb.equal(root.get("department").get("id"), departmentId));
            }

            if (StringUtils.hasText(status)) {
                predicates.add(cb.equal(root.get("status"), Employee.EmployeeStatus.valueOf(status.toUpperCase())));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        Page<Employee> resultPage = employeeRepository.findAll(spec, pageable);
        return PageResponse.from(resultPage.map(employeeMapper::toResponse));
    }

    @Override
    public EmployeeResponse updateEmployee(Long id, EmployeeRequest request) {
        Employee employee = findEmployeeOrThrow(id);

        if (!employee.getEmail().equalsIgnoreCase(request.getEmail())
                && employeeRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Employee with email '" + request.getEmail() + "' already exists");
        }

        Department department = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department", "id", request.getDepartmentId()));

        employeeMapper.applyToEntity(employee, request, department);
        Employee updated = employeeRepository.save(employee);

        log.info("Employee updated: {} ({})", updated.getFullName(), updated.getEmployeeCode());
        return employeeMapper.toResponse(updated);
    }

    @Override
    public void deleteEmployee(Long id) {
        Employee employee = findEmployeeOrThrow(id);
        employee.setIsActive(false);
        employee.setStatus(Employee.EmployeeStatus.TERMINATED);
        employeeRepository.save(employee);
        log.info("Employee soft-deleted: {} ({})", employee.getFullName(), employee.getEmployeeCode());
    }

    @Override
    public EmployeeResponse updateEmployeeStatus(Long id, String status) {
        Employee employee = findEmployeeOrThrow(id);
        employee.setStatus(Employee.EmployeeStatus.valueOf(status.toUpperCase()));
        Employee updated = employeeRepository.save(employee);
        log.info("Employee '{}' status changed to {}", updated.getFullName(), updated.getStatus());
        return employeeMapper.toResponse(updated);
    }

    @Override
    public EmployeeResponse uploadProfilePhoto(Long id, MultipartFile file) {
        Employee employee = findEmployeeOrThrow(id);

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Uploaded file is empty");
        }

        try {
            Path uploadPath = Paths.get(uploadDir, "profile-photos");
            Files.createDirectories(uploadPath);

            String originalFilename = StringUtils.cleanPath(file.getOriginalFilename() != null ? file.getOriginalFilename() : "photo");
            String extension = originalFilename.contains(".") ? originalFilename.substring(originalFilename.lastIndexOf('.')) : "";
            String storedFilename = "emp-" + employee.getId() + "-" + UUID.randomUUID() + extension;

            Path targetPath = uploadPath.resolve(storedFilename);
            Files.copy(file.getInputStream(), targetPath);

            employee.setProfilePhoto("/uploads/profile-photos/" + storedFilename);
            Employee updated = employeeRepository.save(employee);

            log.info("Profile photo uploaded for employee '{}'", updated.getFullName());
            return employeeMapper.toResponse(updated);
        } catch (IOException ex) {
            log.error("Failed to store profile photo for employee id {}", id, ex);
            throw new RuntimeException("Failed to store uploaded file. Please try again.");
        }
    }

    private Employee findEmployeeOrThrow(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", id));
    }

    private long nextSequence() {
        return employeeRepository.count() + 1;
    }

    private Pageable buildPageable(int page, int size, String sortBy, String direction) {
        Sort.Direction sortDirection = "desc".equalsIgnoreCase(direction) ? Sort.Direction.DESC : Sort.Direction.ASC;
        String property = StringUtils.hasText(sortBy) ? sortBy : "id";
        return PageRequest.of(Math.max(page, 0), Math.max(size, 1), Sort.by(sortDirection, property));
    }
}
