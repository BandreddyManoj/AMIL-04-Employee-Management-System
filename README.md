# Employee Management System — Phase 1 (Core Foundation)

A production-style Spring Boot 3 / Java 21 REST API foundation for a full
Employee Management System, built with enterprise layering (controller →
service → repository), JWT authentication, role-based authorization, and
Swagger documentation.

## What's included in this phase

- **Project scaffold**: full Maven layout, package structure per spec
  (`controller`, `service/interfaces`, `service/implementation`,
  `repository`, `entity`, `dto`, `mapper`, `exception`, `config`,
  `security`, `util`, `constants`).
- **Auth module**: register, login (JWT issuance), forgot password,
  reset password, role-based authorization (`ROLE_ADMIN`, `ROLE_HR`,
  `ROLE_EMPLOYEE`), BCrypt password hashing.
- **Employee module**: registration, get by id/code, list (paginated +
  sortable), search (keyword/department/status via JPA Specifications),
  update, soft-delete, status update, profile photo upload, automatic
  employee code generation (`EMP-000001`).
- **Department module**: CRUD, manager/head assignment, employee count,
  budget/location/description fields.
- **Cross-cutting**: global exception handler with a consistent JSON
  error shape, request validation (Jakarta Validation), JPA auditing
  (`createdDate`/`updatedDate`/`createdBy`/`updatedBy`/`isActive` on
  every entity), Swagger/OpenAPI UI with a bearer-token authorize button,
  CORS configuration, multipart file upload configuration.

## Not yet included (next phases)

Attendance, Leave, Payroll, Performance, Project, Task, Document modules,
Dashboard/Reports (PDF/Excel export), the Bootstrap frontend, and QR/ID
card generation are part of the original spec but are **not** built yet.
Ask to continue with any of these and they'll be added following the same
layered pattern already established here.

## Prerequisites

- JDK 21
- Maven 3.9+
- MySQL 8.x running locally (or update `application.properties`)

## Database setup

The schema is auto-created/updated by Hibernate (`ddl-auto=update`) against
a database named `employee_management_system` (created automatically via
`createDatabaseIfNotExist=true`). For production, switch `ddl-auto` to
`validate` and manage schema changes with a migration tool (Flyway/Liquibase).

Update credentials in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_management_system
spring.datasource.username=root
spring.datasource.password=root
```

## Running the app

```bash
mvn clean install
mvn spring-boot:run
```

The API starts on `http://localhost:8080`.

## API documentation

Swagger UI: `http://localhost:8080/swagger-ui.html`
OpenAPI JSON: `http://localhost:8080/api-docs`

## Quick start — auth flow

1. `POST /api/auth/register` with `{"username":"admin1","email":"admin@ems.com","password":"Admin@123","roles":["ROLE_ADMIN"]}`
2. `POST /api/auth/login` with `{"username":"admin1","password":"Admin@123"}` → returns `accessToken`
3. Send `Authorization: Bearer <accessToken>` on subsequent requests.

## Sample endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/forgot-password` | Public |
| POST | `/api/auth/reset-password` | Public |
| POST | `/api/departments` | ADMIN, HR |
| GET | `/api/departments` | ADMIN, HR |
| PATCH | `/api/departments/{id}/manager?employeeId=` | ADMIN, HR |
| POST | `/api/employees` | ADMIN, HR |
| GET | `/api/employees?page=0&size=10&sortBy=id&direction=asc` | ADMIN, HR |
| GET | `/api/employees/search?keyword=&departmentId=&status=` | ADMIN, HR |
| PATCH | `/api/employees/{id}/status?status=ON_LEAVE` | ADMIN, HR |
| POST | `/api/employees/{id}/photo` (multipart) | ADMIN, HR |

## Coding standards applied

- Constructor injection only (`@RequiredArgsConstructor`), no field injection
- Lombok for boilerplate (`@Getter/@Setter/@Builder`)
- DTOs isolate the API contract from JPA entities
- Every entity extends `BaseEntity` (id, createdDate, updatedDate,
  createdBy, updatedBy, isActive)
- Centralized constants (`AppConstants`) instead of magic strings
- Global exception handling — no leaking stack traces to clients
- SLF4J logging at key business-logic decision points
