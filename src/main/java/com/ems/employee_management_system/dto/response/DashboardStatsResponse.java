package com.ems.employee_management_system.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsResponse {
    private long totalEmployees;
    private long activeEmployees;
    private long onLeaveEmployees;
    private long totalDepartments;
    private long activeProjects;
    private long openTasks;
    private long pendingLeaveRequests;
    private long todayPresentCount;
    private long totalPayrollRecords;
}
