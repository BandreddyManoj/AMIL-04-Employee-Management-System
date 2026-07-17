package com.ems.employee_management_system.service.implementation;

import com.ems.employee_management_system.dto.request.PayrollRequest;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.dto.response.PayrollResponse;
import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.entity.Payroll;
import com.ems.employee_management_system.entity.Payroll.PayrollStatus;
import com.ems.employee_management_system.exception.DuplicateResourceException;
import com.ems.employee_management_system.exception.ResourceNotFoundException;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.repository.PayrollRepository;
import com.ems.employee_management_system.service.interfaces.PayrollService;
import com.lowagie.text.Document;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class PayrollServiceImpl implements PayrollService {

    private final PayrollRepository payrollRepository;
    private final EmployeeRepository employeeRepository;

    @Override
    public PayrollResponse processPayroll(PayrollRequest request) {
        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", request.getEmployeeId()));

        payrollRepository.findByEmployeeIdAndPayPeriodStartAndPayPeriodEnd(
                request.getEmployeeId(), request.getPayPeriodStart(), request.getPayPeriodEnd()
        ).ifPresent(p -> { throw new DuplicateResourceException("Payroll already processed for this period"); });

        BigDecimal basic = employee.getSalary() != null ? employee.getSalary() : BigDecimal.ZERO;
        BigDecimal allowances = request.getAllowances() != null ? request.getAllowances() : BigDecimal.ZERO;
        BigDecimal deductions = request.getDeductions() != null ? request.getDeductions() : BigDecimal.ZERO;
        BigDecimal netPay = basic.add(allowances).subtract(deductions);

        Payroll payroll = new Payroll();
        payroll.setEmployee(employee);
        payroll.setPayPeriodStart(request.getPayPeriodStart());
        payroll.setPayPeriodEnd(request.getPayPeriodEnd());
        payroll.setBasicSalary(basic);
        payroll.setAllowances(allowances);
        payroll.setDeductions(deductions);
        payroll.setNetPay(netPay);
        payroll.setPaymentDate(LocalDate.now());
        payroll.setStatus(PayrollStatus.PAID);

        Payroll saved = payrollRepository.save(payroll);
        log.info("Payroll processed for employee {} | Net Pay: {}", employee.getFullName(), netPay);
        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<PayrollResponse> getMyPayroll(Long employeeId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "payPeriodStart"));
        return PageResponse.from(payrollRepository.findByEmployeeId(employeeId, pageable).map(this::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<PayrollResponse> getEmployeePayroll(Long employeeId, int page, int size) {
        return getMyPayroll(employeeId, page, size);
    }

    @Override
    public void downloadPayslip(Long payrollId, HttpServletResponse response) {
        Payroll payroll = payrollRepository.findById(payrollId)
                .orElseThrow(() -> new ResourceNotFoundException("Payroll", "id", payrollId));

        response.setContentType("application/pdf");
        response.setHeader("Content-Disposition", "attachment; filename=payslip-" + payrollId + ".pdf");

        try (Document doc = new Document()) {
            PdfWriter.getInstance(doc, response.getOutputStream());
            doc.open();
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18);
            Font bodyFont = FontFactory.getFont(FontFactory.HELVETICA, 12);

            doc.add(new Paragraph("EMS Payslip", titleFont));
            doc.add(new Paragraph(" "));
            doc.add(new Paragraph("Employee: " + payroll.getEmployee().getFullName(), bodyFont));
            doc.add(new Paragraph("Employee Code: " + payroll.getEmployee().getEmployeeCode(), bodyFont));
            doc.add(new Paragraph("Pay Period: " + payroll.getPayPeriodStart() + " to " + payroll.getPayPeriodEnd(), bodyFont));
            doc.add(new Paragraph("Basic Salary: " + payroll.getBasicSalary(), bodyFont));
            doc.add(new Paragraph("Allowances: " + payroll.getAllowances(), bodyFont));
            doc.add(new Paragraph("Deductions: " + payroll.getDeductions(), bodyFont));
            doc.add(new Paragraph("Net Pay: " + payroll.getNetPay(), bodyFont));
            doc.add(new Paragraph("Payment Date: " + payroll.getPaymentDate(), bodyFont));
            doc.add(new Paragraph("Status: " + payroll.getStatus(), bodyFont));
        } catch (Exception e) {
            log.error("Failed to generate payslip PDF for payroll {}", payrollId, e);
            throw new RuntimeException("Failed to generate payslip");
        }
    }

    @Override
    public void exportPayrollExcel(HttpServletResponse response) {
        List<Payroll> records = payrollRepository.findAll();
        response.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename=payroll-report.xlsx");

        try (Workbook workbook = new XSSFWorkbook()) {
            Sheet sheet = workbook.createSheet("Payroll");
            Row header = sheet.createRow(0);
            String[] cols = {"ID", "Employee", "Code", "Period Start", "Period End", "Basic", "Allowances", "Deductions", "Net Pay", "Status"};
            for (int i = 0; i < cols.length; i++) {
                header.createCell(i).setCellValue(cols[i]);
            }

            int rowIdx = 1;
            for (Payroll p : records) {
                Row row = sheet.createRow(rowIdx++);
                row.createCell(0).setCellValue(p.getId());
                row.createCell(1).setCellValue(p.getEmployee().getFullName());
                row.createCell(2).setCellValue(p.getEmployee().getEmployeeCode());
                row.createCell(3).setCellValue(p.getPayPeriodStart().toString());
                row.createCell(4).setCellValue(p.getPayPeriodEnd().toString());
                row.createCell(5).setCellValue(p.getBasicSalary().doubleValue());
                row.createCell(6).setCellValue(p.getAllowances().doubleValue());
                row.createCell(7).setCellValue(p.getDeductions().doubleValue());
                row.createCell(8).setCellValue(p.getNetPay().doubleValue());
                row.createCell(9).setCellValue(p.getStatus().name());
            }
            workbook.write(response.getOutputStream());
        } catch (IOException e) {
            log.error("Failed to export payroll Excel", e);
            throw new RuntimeException("Failed to generate Excel report");
        }
    }

    private PayrollResponse toResponse(Payroll p) {
        return PayrollResponse.builder()
                .id(p.getId())
                .employeeId(p.getEmployee().getId())
                .employeeName(p.getEmployee().getFullName())
                .employeeCode(p.getEmployee().getEmployeeCode())
                .payPeriodStart(p.getPayPeriodStart())
                .payPeriodEnd(p.getPayPeriodEnd())
                .basicSalary(p.getBasicSalary())
                .allowances(p.getAllowances())
                .deductions(p.getDeductions())
                .netPay(p.getNetPay())
                .paymentDate(p.getPaymentDate())
                .status(p.getStatus())
                .build();
    }
}
