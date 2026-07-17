package com.ems.employee_management_system.service.interfaces;

import com.ems.employee_management_system.dto.request.TaskRequest;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.dto.response.TaskResponse;
import com.ems.employee_management_system.entity.Task.TaskStatus;

import java.util.List;

public interface TaskService {
    TaskResponse createTask(TaskRequest request);
    TaskResponse getTaskById(Long id);
    List<TaskResponse> getTasksByProject(Long projectId);
    PageResponse<TaskResponse> getMyTasks(Long employeeId, int page, int size);
    TaskResponse updateTask(Long id, TaskRequest request);
    TaskResponse updateTaskStatus(Long id, TaskStatus status);
    void deleteTask(Long id);
}
