# 🚀 Job Importer & Analytics Dashboard

> A production-ready job aggregation platform with async processing, real-time analytics, and admin monitoring.

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10-red)](https://nestjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7-green)](https://www.mongodb.com/)
[![Redis](https://img.shields.io/badge/Redis-BullMQ-red)](https://docs.bullmq.io/)

---

## 📋 Overview

Distributed system for fetching, processing, and analyzing job listings from external feeds. Features queue-based ingestion, deduplication, and a real-time admin dashboard.

### Key Features

✓ **Automated Ingestion** - Hourly cron job fetches from external feeds  
✓ **Queue Processing** - BullMQ handles async job processing  
✓ **Smart Deduplication** - Prevents duplicate entries via `jobId`  
✓ **Real-time Analytics** - Live metrics and import tracking  
✓ **Admin Dashboard** - Search, filter, and monitor all jobs  
✓ **Audit Logs** - Complete import history with failure tracking  

---

## 🏗️ Architecture

```
External Feeds → Cron → Fetch Service → Redis Queue → Worker
                                                        ↓
                                        MongoDB ← [Jobs + Logs]
                                                        ↓
                                            Analytics Service
                                                        ↓
                                            Next.js Dashboard
```

### Core Components

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 16 + Shadcn UI | Admin dashboard & analytics |
| **Backend** | NestJS + TypeScript | API & business logic |
| **Database** | MongoDB + Mongoose | Job storage & logs |
| **Queue** | Redis + BullMQ | Async job processing |
| **Auth** | JWT (HTTP-only cookies) | Secure admin access |

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Docker (for Redis)
- MongoDB (local or cloud)

### 1. Clone Repository

```bash
git clone <repo-url>
cd JobImporter
```

### 2. Backend Setup

```bash
cd server
npm install

# Create .env file
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/job-importer
JWT_SECRET=your_super_secret_key_change_in_production

REDIS_HOST=localhost
REDIS_PORT=6379

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
EOF

# Start Redis
docker-compose up -d

# Seed admin user
npm run seed:admin

# Start server
npm run start:dev
```

**Backend:** `http://localhost:5000`

### 3. Frontend Setup

```bash
cd client
npm install

# Create .env
echo "NEXT_PUBLIC_API_BASE_URL=http://localhost:5000" > .env

# Start frontend
npm run dev
```

**Frontend:** `http://localhost:3000`

### 4. Login

```
Email: admin@example.com
Password: admin123
```

---

## 📂 Project Structure

```
JobImporter/
├── client/                    # Next.js App Router
│   └── src/
│       ├── app/              # Pages (auth, dashboard, jobs, logs)
│       ├── components/       # UI components (Shadcn)
│       ├── hooks/api/        # API integration hooks
│       ├── store/            # Zustand state management
│       └── lib/              # Axios config & utils
│
└── server/                    # NestJS Backend
    └── src/
        ├── common/           # Guards & utilities
        ├── modules/
        │   ├── auth/         # JWT authentication
        │   ├── jobs/         # Job fetch & storage
        │   ├── queue/        # BullMQ worker
        │   ├── import-logs/  # Audit logging
        │   ├── analytic/     # Real-time metrics
        │   └── cron/         # Hourly job scheduler
        └── seeders/          # Admin user seeder
```

---

## 🔄 Data Flow

### Import Pipeline

1. **Cron Trigger** - Runs hourly via NestJS scheduler
2. **Fetch Feeds** - Parse RSS/XML from external sources
3. **Queue Jobs** - Push to Redis for async processing
4. **Worker Process** - Dedupe by `jobId`, insert/update MongoDB
5. **Log Results** - Record success/failure stats

### Database Collections

**Jobs Collection**
```typescript
{
  jobId: string        // Unique identifier
  title: string
  company: string
  location: string
  description: string
  postedDate: Date
  source: string
  createdAt: Date
  updatedAt: Date
}
```

**Import Logs Collection**
```typescript
{
  source: string
  totalFetched: number
  imported: number
  newJobs: number
  updatedJobs: number
  failedJobs: number
  failureReasons: string[]
  timestamp: Date
}
```

---

## 🎯 API Endpoints

### Authentication
- `POST /auth/login` - Admin login (returns JWT cookie)
- `POST /auth/logout` - Clear auth session

### Jobs
- `GET /jobs` - Paginated job list (+ search)
- `GET /jobs/:id` - Job details

### Import Logs
- `GET /import-logs` - Paginated logs (+ filters)

### Analytics
- `GET /analytics` - System metrics
  - Total jobs
  - Today's imports
  - New/updated counts
  - Failed imports

---

## 🔒 Security

- ✅ JWT stored in **HTTP-only cookies**
- ✅ Auth guards on all admin routes
- ✅ No public ingestion endpoints
- ✅ Environment-based secrets

### Production Checklist

- [ ] Change `JWT_SECRET` to strong random value
- [ ] Use MongoDB Atlas (cloud database)
- [ ] Use managed Redis (e.g., Upstash, Redis Cloud)
- [ ] Enable HTTPS with secure cookie flags
- [ ] Add API rate limiting
- [ ] Configure CORS whitelist

---

## 📊 Analytics Dashboard

Real-time metrics derived from database aggregations:

- **Total Jobs Stored** - Complete dataset count
- **Total Imports** - Historical import operations
- **Today's Activity** - New/updated jobs count
- **Failure Tracking** - Error rates and reasons

No caching layer - always reflects current database state.

---

## 🛠️ Tech Stack Details

### Frontend (`client/`)

| Package | Purpose |
|---------|---------|
| Next.js 16 (App Router) | React framework with SSR |
| TypeScript | Type safety |
| Shadcn UI | Accessible component library |
| Zustand | Lightweight state management |
| Axios | HTTP client with interceptors |

### Backend (`server/`)

| Package | Purpose |
|---------|---------|
| NestJS | Enterprise Node.js framework |
| Mongoose | MongoDB ODM |
| BullMQ | Redis-based queue system |
| Passport JWT | Authentication strategy |
| @nestjs/schedule | Cron job management |

---

## 🔧 Development Commands

### Backend
```bash
npm run start:dev    # Development mode with hot reload
npm run build        # Production build
npm run start:prod   # Production server
npm run seed:admin   # Create admin user
```

### Frontend
```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint check
```

### Redis
```bash
docker-compose up -d     # Start Redis
docker-compose down      # Stop Redis
docker-compose logs -f   # View logs
```

---

## 🎨 Design Principles

1. **Async-First** - Never block on external feeds
2. **Queue Decoupling** - Separate fetch from storage
3. **Source of Truth** - Real-time analytics from DB
4. **Observability** - Comprehensive logging at every layer
5. **Modularity** - Clear separation of concerns
6. **Scalability** - Horizontal worker scaling support

---

## 📈 Scalability

The architecture supports growth via:

- **Multiple Workers** - Scale BullMQ processors horizontally
- **Stateless API** - Add more NestJS instances behind load balancer
- **Database Indexing** - Indexed `jobId` for fast lookups
- **Queue Buffering** - Redis handles traffic spikes
- **Modular Services** - Independent service scaling

---

## 🐛 Troubleshooting

**Redis connection errors?**
```bash
docker-compose ps  # Check if Redis is running
docker-compose logs redis
```

**MongoDB connection issues?**
- Verify `MONGODB_URI` in `.env`
- Ensure MongoDB is running: `mongosh`

**Admin login fails?**
```bash
npm run seed:admin  # Re-seed admin user
```

**Jobs not importing?**
- Check Redis queue: Visit `http://localhost:5000/queue/status`
- Review import logs in dashboard
- Check backend console for errors

---

## 📝 License

MIT

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

---

**Built with ❤️ using NestJS & Next.js**
