package com.ems.employee_management_system.dto.response;

import com.ems.employee_management_system.entity.Task.TaskPriority;
import com.ems.employee_management_system.entity.Task.TaskStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TaskResponse {
    private Long id;
    private Long projectId;
    private String projectName;
    private Long assignedEmployeeId;
    private String assignedEmployeeName;
    private String title;
    private String description;
    private LocalDate dueDate;
    private TaskPriority priority;
    private TaskStatus status;
}
