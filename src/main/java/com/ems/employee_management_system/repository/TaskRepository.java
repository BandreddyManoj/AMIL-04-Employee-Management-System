package com.ems.employee_management_system.repository;

import com.ems.employee_management_system.entity.Task;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByProjectId(Long projectId);

    Page<Task> findByAssignedEmployeeId(Long employeeId, Pageable pageable);

    long countByStatus(Task.TaskStatus status);
}
