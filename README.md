# SaaS Analytics Dashboard

A full-stack SaaS analytics and subscription management application built with React, Redux Toolkit, Node.js, Express, and MongoDB. It includes role-based access control (`admin` and `user`), time-series revenue/growth visualizations, CSV report exports, and SSLCommerz sandbox payment integration.

## Demo Access

Use the seeded test accounts (or the one-click fill buttons on the login screen) to test different role permissions:

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@demo.com` | `123456` | Analytics overview, Admin Panel, CSV data export, system metrics |
| **User** | `user@demo.com` | `123456` | Analytics overview, date range filtering, Pro plan upgrade |

---

## Features

- **Authentication & RBAC:** JWT-based authentication with protected frontend routes (`ProtectedRoute`) and backend role verification middleware (`authMiddleware`).
- **Analytics & Filtering:** Interactive MRR area charts and metric bar charts powered by Recharts with dynamic `7d`, `30d`, and `90d` date range filtering.
- **Admin Controls:** Dedicated `AdminPanel` accessible only to admin accounts with CSV export utilities (`utils/csv.js`).
- **Theme System:** Persistent Dark (`Polar Night #0B1423`) and Light (`Frost White #EEF2F6`) mode switching with `Aurora Green (#3DF5A6)` highlights.
- **Payment Integration:** Subscription checkout workflow integrated with SSLCommerz Sandbox (`paymentController.js`), recording transactions and upgrading user tier status in MongoDB.

---

## Project Structure

```text
├──  server/                     # Express & MongoDB backend
│   ├── config/                  # DB connection & SSLCommerz config
│   ├── controllers/             # Auth, analytics, and payment handlers
│   ├── middleware/              # JWT auth & centralized error handler
│   ├── models/                  # User, Metric, and Transaction schemas
│   ├── routes/                  # API route definitions
│   ├── utils/                   # Async wrapper utility
│   ├── seed.js                  # Database seeder for demo users & metrics
│   └── server.js                # Entry point
│
└──          client/             # React (Vite) frontend
    └── src/
        ├── components/
        │   ├── charts/          # MrrAreaChart, MetricBarChart, ChartTooltip
        │   ├── layout/          # DashboardLayout, Navbar, Sidebar
        │   └── ...              # AdminPanel, KpiCard, PaymentNotice, ThemeToggle
        ├── hooks/               # Custom chart theme hook
        ├── pages/               # LoginPage, DashboardPage
        ├── services/            # Axios instance with interceptors
        ├── store/               # Redux Toolkit slices (auth, analytics, theme)
        └── utils/               # CSV export & number formatters
```

---

## Local Setup

### 1. Backend (`saas-analytics-api`)

```bash
cd saas-analytics-api
npm install
```

Create a `.env` file in `saas-analytics-api/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STORE_ID=your_sslcommerz_store_id
STORE_PASSWD=your_sslcommerz_store_password
IS_LIVE=false
CLIENT_URL=http://localhost:5173
```

Seed initial demo data and start the server:

```bash
node seed.js
npm start
```

### 2. Frontend (`saas-analytics-client`)

```bash
cd saas-analytics-client
npm install
```

Create a `.env` file based on `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Run the development server:

```bash
npm run dev
```
