package com.ems.employee_management_system.repository;

import com.ems.employee_management_system.entity.Payroll;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.Optional;

public interface PayrollRepository extends JpaRepository<Payroll, Long> {

    Page<Payroll> findByEmployeeId(Long employeeId, Pageable pageable);

    Optional<Payroll> findByEmployeeIdAndPayPeriodStartAndPayPeriodEnd(
            Long employeeId, LocalDate start, LocalDate end);
}
