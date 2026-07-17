package com.ems.employee_management_system.repository;

import com.ems.employee_management_system.entity.Document;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DocumentRepository extends JpaRepository<Document, Long> {

    Page<Document> findByEmployeeId(Long employeeId, Pageable pageable);
}
