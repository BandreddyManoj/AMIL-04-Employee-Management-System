package com.ems.employee_management_system.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LeaveApprovalDto {

    @NotNull(message = "Approval status is required")
    private Boolean approved;

    private String rejectionReason;
}
