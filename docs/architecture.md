# Job Importer & Analytics Dashboard - Architecture

## System Overview
Distributed job ingestion system with async processing, persistent storage, and real-time admin dashboard.

**Core Components:**
- Queue-driven ingestion pipeline
- MongoDB storage layer
- Real-time analytics dashboard
- Admin-only access control

---

## Architecture Diagram
```
External Job Feeds (RSS/XML)
    ↓
Cron Scheduler (hourly)
    ↓
Job Fetch Service
    ↓
Redis Queue
    ↓
Worker (dedupe + store)
    ↓
├── Jobs Collection (MongoDB)
└── Import Logs Collection
    ↓
Analytics Service
    ↓
Admin Dashboard (Next.js)
```

---

## Data Flow

### 1. Job Import Pipeline
1. Cron triggers feed fetch (hourly)
2. Parse RSS/XML feeds
3. Push jobs to Redis queue
4. Worker processes asynchronously:
   - Check jobId for duplicates
   - Insert new or update existing
5. Log import summary (fetched, new, updated, failed)

### 2. Queue Architecture
- Buffers between ingestion and DB writes
- Enables retry logic and horizontal scaling
- Prevents blocking operations

---

## Database Schema

### Jobs Collection
- `jobId` (unique)
- `title`, `company`, `location`, `description`
- `postedDate`, `source`, `timestamps`

### Import Logs Collection
- `source`, `totalFetched`, `imported`, `newJobs`, `updatedJobs`
- `failedJobs`, `failureReasons`, `timestamp`

---

## Analytics

**Real-time aggregations from DB:**
- Total jobs stored
- Total imports
- Today's imports/new jobs/updates
- Failed imports count

No caching layer - always reflects current DB state.

---

## API Layer

### Endpoints
- **Auth**: JWT-based admin login
- **Jobs**: Paginated list, search, detail view
- **Import Logs**: Filtered logs with pagination
- **Analytics**: System metrics

All routes protected by auth guards.

---

## Frontend (Next.js)

- Sidebar navigation
- Protected dashboard routes
- Modules: Jobs view, Import logs, Analytics cards
- Real-time data fetch (no stale cache)

---

## Security
- Admin-only authentication (JWT + HTTP-only cookies)
- Guarded backend routes
- No public ingestion endpoints

---

## Scalability & Reliability

**Scalability:**
- Horizontal worker scaling
- Stateless API design
- Redis queue buffering
- DB indexing on `jobId`

**Reliability:**
- Queue retry mechanism
- Failure tracking per import
- Safe feed parsing
- Worker isolation from API

---

## Design Principles
- Async ingestion (never direct DB writes from fetch)
- Queue-based decoupling
- Separation of concerns (fetch → process → store → display)
- Real-time analytics from source of truth
- Observability through structured logging

---

## Key Benefits
✓ Continuous, reliable job imports  
✓ Async processing prevents blocking  
✓ Consistent data with deduplication  
✓ Real-time admin visibility  
✓ Horizontally scalable
