package com.ems.employee_management_system.service.implementation;

import com.ems.employee_management_system.dto.response.DocumentResponse;
import com.ems.employee_management_system.dto.response.PageResponse;
import com.ems.employee_management_system.entity.Document;
import com.ems.employee_management_system.entity.Document.DocumentType;
import com.ems.employee_management_system.entity.Employee;
import com.ems.employee_management_system.exception.ResourceNotFoundException;
import com.ems.employee_management_system.repository.DocumentRepository;
import com.ems.employee_management_system.repository.EmployeeRepository;
import com.ems.employee_management_system.service.interfaces.DocumentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class DocumentServiceImpl implements DocumentService {

    private final DocumentRepository documentRepository;
    private final EmployeeRepository employeeRepository;

    @Value("${app.upload.dir}")
    private String uploadDir;

    @Override
    public DocumentResponse uploadDocument(Long employeeId, MultipartFile file, DocumentType documentType) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", employeeId));

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Uploaded file is empty");
        }

        try {
            Path docPath = Paths.get(uploadDir, "documents");
            Files.createDirectories(docPath);

            String originalName = StringUtils.cleanPath(file.getOriginalFilename() != null ? file.getOriginalFilename() : "document");
            String ext = originalName.contains(".") ? originalName.substring(originalName.lastIndexOf('.')) : "";
            String storedName = "doc-" + employeeId + "-" + UUID.randomUUID() + ext;
            Files.copy(file.getInputStream(), docPath.resolve(storedName));

            Document doc = new Document();
            doc.setEmployee(employee);
            doc.setFileName(originalName);
            doc.setFileType(file.getContentType());
            doc.setFileUrl("/uploads/documents/" + storedName);
            doc.setUploadDate(LocalDateTime.now());
            doc.setDocumentType(documentType != null ? documentType : DocumentType.OTHER);

            Document saved = documentRepository.save(doc);
            log.info("Document uploaded for employee {}: {}", employee.getFullName(), originalName);
            return toResponse(saved);
        } catch (IOException e) {
            log.error("Failed to upload document for employee {}", employeeId, e);
            throw new RuntimeException("Failed to store document");
        }
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<DocumentResponse> getMyDocuments(Long employeeId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "uploadDate"));
        return PageResponse.from(documentRepository.findByEmployeeId(employeeId, pageable).map(this::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<DocumentResponse> getEmployeeDocuments(Long employeeId, int page, int size) {
        return getMyDocuments(employeeId, page, size);
    }

    @Override
    public void deleteDocument(Long documentId, Long employeeId) {
        Document doc = documentRepository.findById(documentId)
                .orElseThrow(() -> new ResourceNotFoundException("Document", "id", documentId));
        doc.setIsActive(false);
        documentRepository.save(doc);
        log.info("Document {} deleted for employee {}", documentId, employeeId);
    }

    private DocumentResponse toResponse(Document d) {
        return DocumentResponse.builder()
                .id(d.getId())
                .employeeId(d.getEmployee().getId())
                .employeeName(d.getEmployee().getFullName())
                .fileName(d.getFileName())
                .fileType(d.getFileType())
                .fileUrl(d.getFileUrl())
                .uploadDate(d.getUploadDate())
                .documentType(d.getDocumentType())
                .build();
    }
}
