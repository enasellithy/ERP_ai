# ERP System — Frontend Architecture & Phase 1 Specification

## 1. Repository & Directory Context
- **Workspace Location:** `./Frontend` (within the current `ERP_ai` repository)
- **Target Remote Repository:** `https://github.com/enasellithy/ERP_front`
- **Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS

---

## 2. Core Architectural Principles (SOLID & Clean Architecture)
The frontend application must follow **SOLID principles** and enforce strict separation between UI components and data-fetching logic:
1. **HTTP Client Layer (`src/lib/http`):** Centralized Axios/Fetch instance with request/response interceptors that automatically attach:
   - `Authorization: Bearer <token>`
   - `Accept-Language: <current_locale>` (`en` or `ar`)
2. **Repository Layer (`src/repositories`):** Implements interfaces (`IAuthRepository`, `IUserRepository`, `IRoleRepository`, `IPermissionRepository`) responsible solely for raw API endpoint communication and DTO mapping.
3. **Service Layer (`src/services`):** Encapsulates frontend business logic, token persistence, permission checks, and state transformations before reaching UI components.
4. **Presentation Layer (`src/app` & `src/components`):** Modular, reusable UI components that consume Services/Hooks and contain zero direct API calls.

---

## 3. Bilingual Localization (`en` / `ar`) & RTL Support
- Support dynamic switching between **English (`en`)** and **Arabic (`ar`)**.
- Automatically update the root HTML attributes (`lang="ar" dir="rtl"` vs `lang="en" dir="ltr"`) upon language change.
- Store all UI labels, form validations, table headers, and notifications in structured translation dictionaries (`src/locales/en.json` and `src/locales/ar.json`).

---

## 4. Phase 1 Deliverables: Auth & RBAC Dashboard
Build the Phase 1 user interface connecting to the Laravel RESTful API:

### A. Authentication Views & Route Protection
- **Login Page (`/login`):** Email and password authentication with localized validation feedback.
- **Register Page (`/register`):** Account registration form with error handling.
- **Auth Middleware:** Protect `/dashboard/*` routes from unauthenticated access and enforce RBAC visibility rules (granting full UI access to `superadmin`).

### B. Users, Roles & Permissions Management UI
Build complete management views for **Users**, **Roles**, and **Permissions**, supporting the backend's 7-method lifecycle:
- **List & Filter View (`index`):** Paginated data tables with a toggle to view **Active** vs **Trashed (Soft-Deleted)** records.
- **Create & Edit Modals/Pages (`store` / `update`):** Forms for creating and updating users, assigning roles, and attaching permissions.
- **Detail View (`show`):** Read-only view displaying record metadata and assigned permissions.
- **Delete Actions (`destroy` / `restore` / `forceDelete`):**
  - Soft Delete button on active records.
  - Restore and Permanent Delete (Force Delete with confirmation dialog) buttons on trashed records.

---

## 5. Execution & Git Workflow
1. Ensure environment variable `NEXT_PUBLIC_API_URL` points to the backend API.
2. Verify TypeScript compilation and production build (`npm run build`) pass with zero errors.
3. Commit all changes inside `./Frontend` and push to the `Frontend` remote (`https://github.com/enasellithy/ERP_front`) as well as the current workspace repository.
