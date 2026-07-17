package com.ems.employee_management_system.service.interfaces;

import com.ems.employee_management_system.dto.request.ProjectRequest;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.dto.response.ProjectResponse;

public interface ProjectService {
    ProjectResponse createProject(ProjectRequest request);
    ProjectResponse getProjectById(Long id);
    PageResponse<ProjectResponse> getAllProjects(int page, int size);
    ProjectResponse updateProject(Long id, ProjectRequest request);
    void deleteProject(Long id);
}
