# Cariot: Senior Coordination Platform

Cariot is a coordination layer for senior transportation, integrating ride-sharing APIs with medical calendar synchronization to provide adult children with peace of mind.

## Current Progress (Alpha v0.2)

### Backend (Node.js + TypeScript)
- [x] **Phase 1: Architecture & Data Modeling**: Defined PostgreSQL schema with Prisma (Users, Relationships, Ride State Machine).
- [x] **Phase 2: The API Bridge**: Implemented `CalendarWatcher` for automated ride scheduling based on upcoming appointments.
- [x] **Phase 3: The Coordination Loop**: Built `MockRideService` to simulate state transitions (Arriving, Completed, Geofence triggers).
- [x] **Production Baseline**: HTTP health/readiness probes, request hardening, rate limits, validated production configuration, graceful shutdown, tests, and CI.

### Frontend (React Native + Expo)
- [x] **Phase 4: Frontend Development**:
    - [x] **Senior Mode**: High-contrast UI with massive buttons for accessibility.
    - [x] **Caregiver Dashboard**: Information-dense timeline for real-time tracking.
    - [x] **Navigation**: Implemented seamless switching between Senior and Caregiver views.
    - [x] **Theming**: Centralized high-contrast theme for visual consistency.

### Key Logic Implemented
- **Intelligence Layer**: Automatically calculates lead times and triggers bookings when appointments are near.
- **Coordination State Machine**: Tracks rides through precise states like `APPOINTMENT_IN_PROGRESS` to notify caregivers of "safe arrival" inside buildings.

## Getting Started

### Backend
1. `cd backend`
2. `npm install`
3. `npm run dev` (Starts the API on port 3000)
4. `curl http://localhost:3000/health`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npx expo start`

### Deployment & Infrastructure (Phase 6)
- [x] **Containerization**: Full Docker support with `Dockerfile` and `docker-compose`.
- [x] **CI/CD**: Automated GitHub Actions workflow for builds and tests.
- [ ] **Production Ready**: The technical baseline is in place, but real ride-provider integration, authentication/authorization, encrypted token persistence, migrations, observability, and compliance validation remain launch blockers.
- [x] **Environment Config**: Standardized `.env.example` for secure secret management.
