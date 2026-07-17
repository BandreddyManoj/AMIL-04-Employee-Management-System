package com.ems.employee_management_system.service.interfaces;

import com.ems.employee_management_system.dto.response.DocumentResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.entity.Document.DocumentType;
import org.springframework.web.multipart.MultipartFile;

public interface DocumentService {
    DocumentResponse uploadDocument(Long employeeId, MultipartFile file, DocumentType documentType);
    PageResponse<DocumentResponse> getMyDocuments(Long employeeId, int page, int size);
    PageResponse<DocumentResponse> getEmployeeDocuments(Long employeeId, int page, int size);
    void deleteDocument(Long documentId, Long employeeId);
}
