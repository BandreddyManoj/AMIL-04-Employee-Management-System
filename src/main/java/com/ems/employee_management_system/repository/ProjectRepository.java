package com.ems.employee_management_system.repository;

import com.ems.employee_management_system.entity.Project;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProjectRepository extends JpaRepository<Project, Long> {

    @Query("SELECT p FROM Project p JOIN p.members m WHERE m.id = :employeeId")
    Page<Project> findByMemberId(@Param("employeeId") Long employeeId, Pageable pageable);
}
