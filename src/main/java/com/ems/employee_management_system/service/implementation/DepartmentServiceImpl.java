package com.ems.employee_management_system.service.implementation;

import com.ems.employee_management_system.dto.request.DepartmentRequest;
import com.ems.employee_management_system.dto.response.DepartmentResponse;
import com.ems.employee_management_system.entity.Department;
import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.exception.DuplicateResourceException;
import com.ems.employee_management_system.exception.ResourceNotFoundException;
import com.ems.employee_management_system.mapper.DepartmentMapper;
import com.ems.employee_management_system.repository.DepartmentRepository;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.service.interfaces.DepartmentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Business logic for department CRUD operations and manager assignment.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;
    private final DepartmentMapper departmentMapper;

    @Override
    public DepartmentResponse createDepartment(DepartmentRequest request) {
        if (departmentRepository.existsByDepartmentNameIgnoreCase(request.getDepartmentName())) {
            throw new DuplicateResourceException("Department '" + request.getDepartmentName() + "' already exists");
        }

        Employee manager = resolveManager(request.getManagerId());
        Department department = departmentMapper.toEntity(request, manager);
        Department saved = departmentRepository.save(department);

        log.info("Department created: {}", saved.getDepartmentName());
        return departmentMapper.toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public DepartmentResponse getDepartmentById(Long id) {
        return departmentMapper.toResponse(findDepartmentOrThrow(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<DepartmentResponse> getAllDepartments() {
        return departmentRepository.findAll().stream()
                .map(departmentMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public DepartmentResponse updateDepartment(Long id, DepartmentRequest request) {
        Department department = findDepartmentOrThrow(id);

        if (!department.getDepartmentName().equalsIgnoreCase(request.getDepartmentName())
                && departmentRepository.existsByDepartmentNameIgnoreCase(request.getDepartmentName())) {
            throw new DuplicateResourceException("Department '" + request.getDepartmentName() + "' already exists");
        }

        Employee manager = resolveManager(request.getManagerId());
        departmentMapper.applyToEntity(department, request, manager);
        Department updated = departmentRepository.save(department);

        log.info("Department updated: {}", updated.getDepartmentName());
        return departmentMapper.toResponse(updated);
    }

    @Override
    public void deleteDepartment(Long id) {
        Department department = findDepartmentOrThrow(id);
        department.setIsActive(false);
        departmentRepository.save(department);
        log.info("Department soft-deleted: {}", department.getDepartmentName());
    }

    @Override
    public DepartmentResponse assignManager(Long departmentId, Long employeeId) {
        Department department = findDepartmentOrThrow(departmentId);
        Employee manager = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", employeeId));

        department.setManager(manager);
        Department updated = departmentRepository.save(department);

        log.info("Assigned '{}' as manager of department '{}'", manager.getFullName(), department.getDepartmentName());
        return departmentMapper.toResponse(updated);
    }

    private Department findDepartmentOrThrow(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department", "id", id));
    }

    private Employee resolveManager(Long managerId) {
        if (managerId == null) {
            return null;
        }
        return employeeRepository.findById(managerId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", managerId));
    }
}
