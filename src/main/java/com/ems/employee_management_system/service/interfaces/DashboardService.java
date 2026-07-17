package com.ems.employee_management_system.service.interfaces;

import com.ems.employee_management_system.dto.response.DashboardStatsResponse;
import jakarta.servlet.http.HttpServletResponse;

public interface DashboardService {
    DashboardStatsResponse getStats();
    void exportEmployeesExcel(HttpServletResponse response);
}
