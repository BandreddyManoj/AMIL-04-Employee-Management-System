package com.ems.employee_management_system.controller;

import com.ems.employee_management_system.dto.request.LeaveApprovalDto;
import com.ems.employee_management_system.dto.request.LeaveRequestDto;
import com.ems.employee_management_system.dto.response.ApiResponse;
import com.ems.employee_management_system.dto.response.LeaveResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.security.UserPrincipal;
import com.ems.employee_management_system.service.interfaces.LeaveService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "Leave", description = "Leave requests and approvals")
@RestController
@RequestMapping("/api/leaves")
@RequiredArgsConstructor
public class LeaveController {

    private final LeaveService leaveService;

    @Operation(summary = "Apply for leave")
    @PostMapping
    public ResponseEntity<ApiResponse<LeaveResponse>> apply(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody LeaveRequestDto request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Leave application submitted",
                leaveService.applyLeave(principal.getId(), request)));
    }

    @Operation(summary = "View my leave history")
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<PageResponse<LeaveResponse>>> myLeaves(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Leave history retrieved",
                leaveService.getMyLeaves(principal.getId(), page, size)));
    }

    @Operation(summary = "List pending leave requests (Admin/HR)")
    @GetMapping("/pending")
    public ResponseEntity<ApiResponse<List<LeaveResponse>>> pending() {
        return ResponseEntity.ok(ApiResponse.success("Pending leaves retrieved",
                leaveService.getPendingLeaves()));
    }

    @Operation(summary = "Approve a leave request (Admin/HR)")
    @PatchMapping("/{id}/approve")
    public ResponseEntity<ApiResponse<LeaveResponse>> approve(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody LeaveApprovalDto dto) {
        dto = new LeaveApprovalDto(true, null);
        return ResponseEntity.ok(ApiResponse.success("Leave approved",
                leaveService.approveOrRejectLeave(id, principal.getId(), dto)));
    }

    @Operation(summary = "Reject a leave request (Admin/HR)")
    @PatchMapping("/{id}/reject")
    public ResponseEntity<ApiResponse<LeaveResponse>> reject(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody LeaveApprovalDto dto) {
        dto.setApproved(false);
        return ResponseEntity.ok(ApiResponse.success("Leave rejected",
                leaveService.approveOrRejectLeave(id, principal.getId(), dto)));
    }
}
