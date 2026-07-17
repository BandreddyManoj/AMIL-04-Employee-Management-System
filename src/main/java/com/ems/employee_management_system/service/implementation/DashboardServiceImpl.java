package com.ems.employee_management_system.service.implementation;

import com.ems.employee_management_system.dto.response.DashboardStatsResponse;
import com.ems.employee_management_system.entity.Employee.EmployeeStatus;
import com.ems.employee_management_system.entity.LeaveRequest.LeaveStatus;
import com.ems.employee_management_system.entity.Project.ProjectStatus;
import com.ems.employee_management_system.entity.Task.TaskStatus;
import com.ems.employee_management_system.repository.AttendanceRepository;
import com.ems.employee_management_system.repository.DepartmentRepository;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.repository.LeaveRequestRepository;
import com.ems.employee_management_system.repository.PayrollRepository;
import com.ems.employee_management_system.repository.ProjectRepository;
import com.ems.employee_management_system.repository.TaskRepository;
import com.ems.employee_management_system.service.interfaces.DashboardService;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.time.LocalDate;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final ProjectRepository projectRepository;
    private final TaskRepository taskRepository;
    private final LeaveRequestRepository leaveRepository;
    private final AttendanceRepository attendanceRepository;
    private final PayrollRepository payrollRepository;

    @Override
    public DashboardStatsResponse getStats() {
        long total = employeeRepository.count();
        // count by status approximation using search
        long active = employeeRepository.findAll().stream()
                .filter(e -> EmployeeStatus.ACTIVE == e.getStatus()).count();
        long onLeave = employeeRepository.findAll().stream()
                .filter(e -> EmployeeStatus.ON_LEAVE == e.getStatus()).count();
        long depts = departmentRepository.count();
        long activeProjects = projectRepository.findAll().stream()
                .filter(p -> ProjectStatus.ACTIVE == p.getStatus()).count();
        long openTasks = taskRepository.countByStatus(TaskStatus.TODO) + taskRepository.countByStatus(TaskStatus.IN_PROGRESS);
        long pending = leaveRepository.countByStatus(LeaveStatus.PENDING);
        long todayPresent = attendanceRepository.findByDate(LocalDate.now()).size();
        long totalPayroll = payrollRepository.count();

        return DashboardStatsResponse.builder()
                .totalEmployees(total)
                .activeEmployees(active)
                .onLeaveEmployees(onLeave)
                .totalDepartments(depts)
                .activeProjects(activeProjects)
                .openTasks(openTasks)
                .pendingLeaveRequests(pending)
                .todayPresentCount(todayPresent)
                .totalPayrollRecords(totalPayroll)
                .build();
    }

    @Override
    @Transactional
    public void exportEmployeesExcel(HttpServletResponse response) {
        response.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename=employees-report.xlsx");

        try (Workbook workbook = new XSSFWorkbook()) {
            Sheet sheet = workbook.createSheet("Employees");
            Row header = sheet.createRow(0);
            String[] cols = {"ID", "Code", "First Name", "Last Name", "Email", "Department", "Designation", "Joining Date", "Status"};
            for (int i = 0; i < cols.length; i++) {
                header.createCell(i).setCellValue(cols[i]);
            }

            var employees = employeeRepository.findAll();
            int rowIdx = 1;
            for (var e : employees) {
                Row row = sheet.createRow(rowIdx++);
                row.createCell(0).setCellValue(e.getId());
                row.createCell(1).setCellValue(e.getEmployeeCode());
                row.createCell(2).setCellValue(e.getFirstName());
                row.createCell(3).setCellValue(e.getLastName());
                row.createCell(4).setCellValue(e.getEmail());
                row.createCell(5).setCellValue(e.getDepartment() != null ? e.getDepartment().getDepartmentName() : "");
                row.createCell(6).setCellValue(e.getDesignation());
                row.createCell(7).setCellValue(e.getJoiningDate() != null ? e.getJoiningDate().toString() : "");
                row.createCell(8).setCellValue(e.getStatus() != null ? e.getStatus().name() : "");
            }
            workbook.write(response.getOutputStream());
        } catch (IOException ex) {
            log.error("Failed to export employees Excel", ex);
            throw new RuntimeException("Failed to generate Excel report");
        }
    }
}
