# ERP System — System Overview & Cross-Application Architecture

## 1. High-Level System Architecture
The ERP system follows a decoupled **Client-Server Monorepo Workspace** architecture, separating backend business logic from the frontend presentation layer while maintaining independent deployment pipelines:

```text
ERP_ai (Workspace Root)
├── system-architecture/       # Architectural blueprints & phase specifications
│   ├── overview.md            # Cross-system standards, API contract & Git workflow
│   ├── backend-architecture.md
│   └── frontend-architecture.md
├── Backend/                   # RESTful API (Laravel/Go + PostgreSQL) -> pushes to ERP_backend
└── Frontend/                  # Web Client (Next.js + TypeScript)     -> pushes to ERP_front
