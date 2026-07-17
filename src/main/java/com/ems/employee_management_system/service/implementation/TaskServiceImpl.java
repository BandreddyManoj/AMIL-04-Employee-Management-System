package com.ems.employee_management_system.service.implementation;

import com.ems.employee_management_system.dto.request.TaskRequest;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.dto.response.TaskResponse;
import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.entity.Project;
import com.ems.employee_management_system.entity.Task;
import com.ems.employee_management_system.entity.Task.TaskStatus;
import com.ems.employee_management_system.exception.ResourceNotFoundException;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.repository.ProjectRepository;
import com.ems.employee_management_system.repository.TaskRepository;
import com.ems.employee_management_system.service.interfaces.TaskService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;
    private final ProjectRepository projectRepository;
    private final EmployeeRepository employeeRepository;

    @Override
    public TaskResponse createTask(TaskRequest request) {
        Task task = buildTask(new Task(), request);
        Task saved = taskRepository.save(task);
        log.info("Task created: {}", saved.getTitle());
        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public TaskResponse getTaskById(Long id) {
        return toResponse(findTask(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<TaskResponse> getTasksByProject(Long projectId) {
        return taskRepository.findByProjectId(projectId).stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<TaskResponse> getMyTasks(Long employeeId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdDate"));
        return PageResponse.from(taskRepository.findByAssignedEmployeeId(employeeId, pageable).map(this::toResponse));
    }

    @Override
    public TaskResponse updateTask(Long id, TaskRequest request) {
        Task task = buildTask(findTask(id), request);
        return toResponse(taskRepository.save(task));
    }

    @Override
    public TaskResponse updateTaskStatus(Long id, TaskStatus status) {
        Task task = findTask(id);
        task.setStatus(status);
        return toResponse(taskRepository.save(task));
    }

    @Override
    public void deleteTask(Long id) {
        Task task = findTask(id);
        task.setIsActive(false);
        taskRepository.save(task);
    }

    private Task buildTask(Task task, TaskRequest request) {
        Project project = projectRepository.findById(request.getProjectId())
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", request.getProjectId()));
        task.setProject(project);
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setDueDate(request.getDueDate());
        if (request.getPriority() != null) task.setPriority(request.getPriority());
        if (request.getStatus() != null) task.setStatus(request.getStatus());
        if (request.getAssignedEmployeeId() != null) {
            Employee emp = employeeRepository.findById(request.getAssignedEmployeeId())
                    .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", request.getAssignedEmployeeId()));
            task.setAssignedEmployee(emp);
        }
        return task;
    }

    private Task findTask(Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", id));
    }

    private TaskResponse toResponse(Task t) {
        return TaskResponse.builder()
                .id(t.getId())
                .projectId(t.getProject().getId())
                .projectName(t.getProject().getName())
                .assignedEmployeeId(t.getAssignedEmployee() != null ? t.getAssignedEmployee().getId() : null)
                .assignedEmployeeName(t.getAssignedEmployee() != null ? t.getAssignedEmployee().getFullName() : null)
                .title(t.getTitle())
                .description(t.getDescription())
                .dueDate(t.getDueDate())
                .priority(t.getPriority())
                .status(t.getStatus())
                .build();
    }
}
