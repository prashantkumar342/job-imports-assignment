

\# Job Importer Dashboard



A full-stack job importer and analytics dashboard built with \*\*NestJS\*\*, \*\*Next.js\*\*, \*\*MongoDB\*\*, and \*\*Redis (BullMQ)\*\*. The system fetches jobs from external feeds, processes them through a queue, stores them in MongoDB, and provides an admin dashboard with analytics, logs, and job management.



----------



\## Tech Stack



\### Frontend (`client/`)

Tool

Purpose

Next.js 16 (App Router)

Frontend framework

TypeScript

Type safety

Shadcn UI

Component library

Zustand

State management

Axios

HTTP client



\### Backend (`server/`)

---

Tool

Purpose



NestJS

\-

Backend framework

MongoDB + Mongoose

Database \& ODM

Redis + BullMQ

Queue processing

JWT Authentication

Admin auth

Cron Jobs

Hourly import automation

Docker

Redis container



----------



\## Project Structure



```

JobImporter/

├── client/                         # Next.js frontend

│   └── src/

│       ├── app/                    # App Router pages

│       │   ├── auth/

│       │   ├── dashboard/

│       │   ├── jobs/

│       │   ├── import-logs/

│       │   └── not-found.tsx

│       ├── components/

│       │   ├── auth/               # Login UI

│       │   ├── job/                # JobCard, JobDetail

│       │   ├── sidebar/

│       │   ├── analytic/

│       │   ├── import-logs/

│       │   └── ui/                 # Shadcn components

│       ├── hooks/

│       │   └── api/                # Axios API hooks

│       ├── store/                  # Zustand stores

│       ├── providers/

│       ├── context/

│       ├── lib/                    # Axios + utils

│       └── types/

│

└── server/                         # NestJS backend

&nbsp;   └── src/

&nbsp;       ├── common/

&nbsp;       │   ├── guards/             # Auth guard

&nbsp;       │   └── utils/              # ApiResponse, etc.

&nbsp;       ├── modules/

&nbsp;       │   ├── auth/               # Admin authentication

&nbsp;       │   ├── user/

&nbsp;       │   ├── jobs/               # Fetch + store jobs

&nbsp;       │   ├── queue/              # BullMQ worker

&nbsp;       │   ├── import-logs/

&nbsp;       │   ├── analytic/

&nbsp;       │   └── cron/               # Hourly job importer

&nbsp;       ├── seeders/                # Default admin seeder

&nbsp;       └── main.ts



```



----------



\## Local Development Setup



\### Prerequisites



\-   Node.js (v18+)

\-   Docker (for Redis)

\-   MongoDB running locally or a connection URI



----------



\### 1. Clone the Repository



```bash

git clone <repo-url>

cd JobImporter



```



----------



\### Backend Setup (NestJS)



\*\*2. Navigate to the server directory\*\*



```bash

cd server



```



\*\*3. Install dependencies\*\*



```bash

npm install



```



\*\*4. Configure environment variables\*\*



Create a `.env` file inside `server/` based on `.env.example`:



```env

PORT=5000

MONGODB\_URI=mongodb://localhost:27017/job-importer

JWT\_SECRET=your\_super\_secret



REDIS\_HOST=localhost

REDIS\_PORT=6379



ADMIN\_NAME=Admin

ADMIN\_EMAIL=admin@example.com

ADMIN\_PASSWORD=admin123



```



\*\*5. Start Redis via Docker\*\*



Redis is required for the BullMQ queue system.



```bash

docker-compose up -d



```



> To stop Redis: `docker-compose down`



\*\*6. Seed the default admin\*\*



```bash

npm run seed:admin



```



This creates an admin account using the credentials defined in `.env`.



\*\*7. Start the backend server\*\*



```bash

npm run start:dev



```



Backend runs at: `http://localhost:5000`



----------



\### Frontend Setup (Next.js)



\*\*8. Open a new terminal and navigate to the client directory\*\*



```bash

cd client



```



\*\*9. Install dependencies\*\*



```bash

npm install



```



\*\*10. Configure environment variables\*\*



Create a `.env` file inside `client/`:



```env

NEXT\_PUBLIC\_API\_BASE\_URL=http://localhost:5000



```



\*\*11. Start the frontend\*\*



```bash

npm run dev



```



Frontend runs at: `http://localhost:3000`



----------



\## Queue \& Cron System



\-   \*\*Redis\*\* runs via Docker and powers the BullMQ queue

\-   \*\*BullMQ\*\* processes job imports in the background

\-   \*\*Workers\*\* store processed jobs in MongoDB

\-   \*\*Cron job\*\* runs every hour to auto-import new listings

\-   \*\*Import logs\*\* are recorded for analytics and auditing



----------



\## Admin Login



Use the credentials defined in your `server/.env`:



```

Email:    ADMIN\_EMAIL

Password: ADMIN\_PASSWORD



```



----------



\## Main Features



\-   Import jobs from external API feeds

\-   Queue-based background processing with BullMQ

\-   Automatic hourly cron import

\-   JWT-based admin authentication (stored in cookies)

\-   Job listing with search and pagination

\-   Import log tracking

\-   Analytics dashboard

\-   Modern responsive UI with Shadcn



----------



\## Production Checklist



\-   \[ ] Use a strong, unique `JWT\_SECRET`

\-   \[ ] Use MongoDB Atlas (cloud-hosted database)

\-   \[ ] Use a managed Redis cloud instance

\-   \[ ] Enable HTTPS with secure cookie flags

\-   \[ ] Add API rate limiting



----------

