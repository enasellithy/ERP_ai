# ERP System — Backend Architecture & Phase 1 Specification

## 1. Repository & Directory Context
- **Workspace Location:** `./Backend` (within the current `ERP_ai` repository)
- **Target Remote Repository:** `https://github.com/enasellithy/ERP_backend`
- **Tech Stack:** Laravel (PHP) *(or Goravel/Go if configured)* + PostgreSQL + RESTful API

---

## 2. Core Architectural Principles (SOLID & Design Patterns)
All backend modules must strictly follow **SOLID principles** and separate concerns across four distinct layers:
1. **Controllers (`app/Http/Controllers/Api/V1`):** Handle HTTP requests/responses only. No direct Eloquent/DB queries allowed. Return standardized JSON responses via API Resources.
2. **Form Requests (`app/Http/Requests`):** Handle all input validation and authorization checks.
3. **Services (`app/Services`):** Contain all business logic, database transactions, and orchestration between repositories.
4. **Repositories (`app/Repositories`):** Encapsulate all database interactions. Must implement a `BaseRepositoryInterface` and extend an abstract `BaseRepository`.

---

## 3. Standard Controller & Repository Lifecycle (Mandatory for Every Module)
Every resource controller and repository in the system must implement the full 7-method lifecycle:
- `index` — List active records (with pagination, filtering, and optional trashed filter)
- `store` (Create) — Validate and persist a new record
- `show` — Retrieve a single record by ID
- `update` — Validate and update an existing record
- `destroy` (Soft Delete) — Mark record as deleted (`deleted_at` timestamp) without permanent removal
- `restore` — Restore a soft-deleted record (`deleted_at = null`)
- `forceDelete` — Permanently delete a record from PostgreSQL

---

## 4. Bilingual Localization (`en` & `ar`)
- Support **English (`en`)** and **Arabic (`ar`)** across the entire API.
- Implement a `SetLocale` middleware that reads the `Accept-Language` HTTP header (defaulting to `en`).
- Store all validation errors, system messages, and API response labels in `lang/en/` and `lang/ar/`.

---

## 5. Phase 1 Deliverables: Authentication, Roles & Permissions
Build the core security and identity module first before any business ERP modules:

### A. Authentication Module (RESTful API)
- **Endpoints:**
  - `POST /api/v1/auth/register` — User registration (name, email, password, password_confirmation)
  - `POST /api/v1/auth/login` — Email & password login returning an access token (Laravel Sanctum / JWT)
  - `POST /api/v1/auth/logout` — Revoke current access token
  - `GET /api/v1/auth/me` — Retrieve authenticated user profile along with assigned roles and permissions

### B. Roles & Permissions Module (RBAC)
- Implement Role-Based Access Control (using `spatie/laravel-permission` or a clean custom RBAC schema).
- **Superadmin Rule:** Create and seed a `superadmin` role that automatically bypasses/possesses **all permissions** across the system, along with a default Super Admin user seeder.
- **CRUD Endpoints (with Full 7-Method Lifecycle):**
  - Users Management (`/api/v1/users`, plus `/restore` and `/force-delete` routes)
  - Roles Management (`/api/v1/roles`, plus `/restore` and `/force-delete` routes)
  - Permissions Management (`/api/v1/permissions`, plus `/restore` and `/force-delete` routes)

---

## 6. Execution & Git Workflow
1. Configure `.env` for PostgreSQL connection and run all migrations and seeders.
2. Verify all endpoints return consistent JSON structures in both `en` and `ar`.
3. Commit all changes inside `./Backend` and push to the `Backend` remote (`https://github.com/enasellithy/ERP_backend`) as well as the current workspace repository.
