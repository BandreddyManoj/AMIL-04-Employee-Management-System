package com.ems.employee_management_system.service.interfaces;

import com.ems.employee_management_system.dto.request.PayrollRequest;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.dto.response.PayrollResponse;
import jakarta.servlet.http.HttpServletResponse;

public interface PayrollService {
    PayrollResponse processPayroll(PayrollRequest request);
    PageResponse<PayrollResponse> getMyPayroll(Long employeeId, int page, int size);
    PageResponse<PayrollResponse> getEmployeePayroll(Long employeeId, int page, int size);
    void downloadPayslip(Long payrollId, HttpServletResponse response);
    void exportPayrollExcel(HttpServletResponse response);
}
