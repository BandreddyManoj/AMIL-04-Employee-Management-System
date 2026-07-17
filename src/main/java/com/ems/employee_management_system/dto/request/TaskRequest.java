package com.ems.employee_management_system.dto.request;

import com.ems.employee_management_system.entity.Task.TaskPriority;
import com.ems.employee_management_system.entity.Task.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TaskRequest {

    @NotNull(message = "Project ID is required")
    private Long projectId;

    private Long assignedEmployeeId;

    @NotBlank(message = "Task title is required")
    private String title;

    private String description;

    private LocalDate dueDate;

    private TaskPriority priority;

    private TaskStatus status;
}
