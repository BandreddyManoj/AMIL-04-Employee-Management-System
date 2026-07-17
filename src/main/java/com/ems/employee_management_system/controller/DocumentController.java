package com.ems.employee_management_system.controller;

import com.ems.employee_management_system.dto.response.ApiResponse;
import com.ems.employee_management_system.dto.response.DocumentResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.entity.Document.DocumentType;
import com.ems.employee_management_system.security.UserPrincipal;
import com.ems.employee_management_system.service.interfaces.DocumentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@Tag(name = "Documents", description = "Employee document upload and management")
@RestController
@RequestMapping("/api/documents")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;

    @Operation(summary = "Upload a document for the current employee")
    @PostMapping
    public ResponseEntity<ApiResponse<DocumentResponse>> upload(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestPart("file") MultipartFile file,
            @RequestParam(required = false) DocumentType documentType) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Document uploaded",
                documentService.uploadDocument(principal.getId(), file, documentType)));
    }

    @Operation(summary = "View my uploaded documents")
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<PageResponse<DocumentResponse>>> myDocs(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Documents retrieved",
                documentService.getMyDocuments(principal.getId(), page, size)));
    }

    @Operation(summary = "View documents for a specific employee (Admin/HR)")
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<ApiResponse<PageResponse<DocumentResponse>>> employeeDocs(
            @PathVariable Long employeeId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Documents retrieved",
                documentService.getEmployeeDocuments(employeeId, page, size)));
    }

    @Operation(summary = "Delete a document")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id,
                                                     @AuthenticationPrincipal UserPrincipal principal) {
        documentService.deleteDocument(id, principal.getId());
        return ResponseEntity.ok(ApiResponse.success("Document deleted"));
    }
}
