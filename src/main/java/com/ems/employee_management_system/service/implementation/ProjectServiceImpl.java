package com.ems.employee_management_system.service.implementation;

import com.ems.employee_management_system.dto.request.ProjectRequest;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.dto.response.ProjectResponse;
import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.entity.Project;
import com.ems.employee_management_system.exception.ResourceNotFoundException;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.repository.ProjectRepository;
import com.ems.employee_management_system.service.interfaces.ProjectService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final EmployeeRepository employeeRepository;

    @Override
    public ProjectResponse createProject(ProjectRequest request) {
        Project project = new Project();
        mapRequestToEntity(project, request);
        Project saved = projectRepository.save(project);
        log.info("Project created: {}", saved.getName());
        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public ProjectResponse getProjectById(Long id) {
        return toResponse(findProject(id));
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<ProjectResponse> getAllProjects(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdDate"));
        return PageResponse.from(projectRepository.findAll(pageable).map(this::toResponse));
    }

    @Override
    public ProjectResponse updateProject(Long id, ProjectRequest request) {
        Project project = findProject(id);
        mapRequestToEntity(project, request);
        return toResponse(projectRepository.save(project));
    }

    @Override
    public void deleteProject(Long id) {
        Project project = findProject(id);
        project.setIsActive(false);
        projectRepository.save(project);
        log.info("Project soft-deleted: {}", project.getName());
    }

    private void mapRequestToEntity(Project project, ProjectRequest request) {
        project.setName(request.getName());
        project.setDescription(request.getDescription());
        project.setStartDate(request.getStartDate());
        project.setEndDate(request.getEndDate());
        project.setBudget(request.getBudget());
        if (request.getStatus() != null) {
            project.setStatus(request.getStatus());
        }
        if (request.getMemberIds() != null && !request.getMemberIds().isEmpty()) {
            Set<Employee> members = new HashSet<>(employeeRepository.findAllById(request.getMemberIds()));
            project.setMembers(members);
        }
    }

    private Project findProject(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", id));
    }

    private ProjectResponse toResponse(Project p) {
        return ProjectResponse.builder()
                .id(p.getId())
                .name(p.getName())
                .description(p.getDescription())
                .startDate(p.getStartDate())
                .endDate(p.getEndDate())
                .status(p.getStatus())
                .budget(p.getBudget())
                .memberNames(p.getMembers().stream().map(Employee::getFullName).collect(Collectors.toList()))
                .memberCount(p.getMembers().size())
                .build();
    }
}
