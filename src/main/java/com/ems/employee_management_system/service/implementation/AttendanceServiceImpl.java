package com.ems.employee_management_system.service.implementation;

import com.ems.employee_management_system.dto.response.AttendanceResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.entity.Attendance;
import com.ems.employee_management_system.entity.Attendance.AttendanceStatus;
import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.exception.ResourceNotFoundException;
import com.ems.employee_management_system.repository.AttendanceRepository;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.service.interfaces.AttendanceService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class AttendanceServiceImpl implements AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    @Override
    public AttendanceResponse clockIn(Long employeeId) {
        Employee employee = findEmployee(employeeId);
        LocalDate today = LocalDate.now();

        if (attendanceRepository.existsByEmployeeIdAndDate(employeeId, today)) {
            Attendance existing = attendanceRepository.findByEmployeeIdAndDate(employeeId, today).orElseThrow();
            if (existing.getClockInTime() != null) {
                throw new IllegalStateException("Already clocked in today");
            }
        }

        Attendance attendance = attendanceRepository.findByEmployeeIdAndDate(employeeId, today)
                .orElseGet(() -> {
                    Attendance a = new Attendance();
                    a.setEmployee(employee);
                    a.setDate(today);
                    return a;
                });

        attendance.setClockInTime(LocalDateTime.now());
        attendance.setStatus(AttendanceStatus.PRESENT);
        Attendance saved = attendanceRepository.save(attendance);
        log.info("Employee {} clocked in at {}", employee.getFullName(), saved.getClockInTime());
        return toResponse(saved);
    }

    @Override
    public AttendanceResponse clockOut(Long employeeId) {
        LocalDate today = LocalDate.now();
        Attendance attendance = attendanceRepository.findByEmployeeIdAndDate(employeeId, today)
                .orElseThrow(() -> new IllegalStateException("No clock-in record found for today"));

        if (attendance.getClockOutTime() != null) {
            throw new IllegalStateException("Already clocked out today");
        }

        attendance.setClockOutTime(LocalDateTime.now());
        double hours = Duration.between(attendance.getClockInTime(), attendance.getClockOutTime()).toMinutes() / 60.0;
        attendance.setWorkHours(Math.round(hours * 100.0) / 100.0);
        Attendance saved = attendanceRepository.save(attendance);
        log.info("Employee clocked out. Work hours: {}", saved.getWorkHours());
        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<AttendanceResponse> getMyAttendance(Long employeeId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "date"));
        return PageResponse.from(attendanceRepository.findByEmployeeId(employeeId, pageable).map(this::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public List<AttendanceResponse> getTodayAttendance() {
        return attendanceRepository.findByDate(LocalDate.now()).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<AttendanceResponse> getEmployeeAttendance(Long employeeId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "date"));
        return PageResponse.from(attendanceRepository.findByEmployeeId(employeeId, pageable).map(this::toResponse));
    }

    private Employee findEmployee(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", id));
    }

    private AttendanceResponse toResponse(Attendance a) {
        return AttendanceResponse.builder()
                .id(a.getId())
                .employeeId(a.getEmployee().getId())
                .employeeName(a.getEmployee().getFullName())
                .date(a.getDate())
                .clockInTime(a.getClockInTime())
                .clockOutTime(a.getClockOutTime())
                .status(a.getStatus())
                .workHours(a.getWorkHours())
                .build();
    }
}
