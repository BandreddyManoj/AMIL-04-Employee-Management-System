package com.ems.employee_management_system.controller;

import com.ems.employee_management_system.dto.request.TaskRequest;
import com.ems.employee_management_system.dto.response.ApiResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.dto.response.TaskResponse;
import com.ems.employee_management_system.entity.Task.TaskStatus;
import com.ems.employee_management_system.security.UserPrincipal;
import com.ems.employee_management_system.service.interfaces.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "Tasks", description = "Task management")
@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    @Operation(summary = "Create a task for a project")
    @PostMapping
    public ResponseEntity<ApiResponse<TaskResponse>> create(@Valid @RequestBody TaskRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(
                ApiResponse.success("Task created", taskService.createTask(request)));
    }

    @Operation(summary = "Get task by ID")
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TaskResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Task retrieved", taskService.getTaskById(id)));
    }

    @Operation(summary = "Get all tasks for a project")
    @GetMapping("/project/{projectId}")
    public ResponseEntity<ApiResponse<List<TaskResponse>>> byProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(ApiResponse.success("Tasks retrieved", taskService.getTasksByProject(projectId)));
    }

    @Operation(summary = "View my assigned tasks")
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<PageResponse<TaskResponse>>> myTasks(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("My tasks retrieved",
                taskService.getMyTasks(principal.getId(), page, size)));
    }

    @Operation(summary = "Update a task")
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<TaskResponse>> update(@PathVariable Long id,
                                                             @Valid @RequestBody TaskRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Task updated", taskService.updateTask(id, request)));
    }

    @Operation(summary = "Update status of a task")
    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<TaskResponse>> updateStatus(@PathVariable Long id,
                                                                   @RequestParam TaskStatus status) {
        return ResponseEntity.ok(ApiResponse.success("Task status updated", taskService.updateTaskStatus(id, status)));
    }

    @Operation(summary = "Delete a task")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        taskService.deleteTask(id);
        return ResponseEntity.ok(ApiResponse.success("Task deleted"));
    }
}
