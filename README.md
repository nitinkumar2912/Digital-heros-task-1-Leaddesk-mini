# LeadDesk Mini

A modern, production-quality lead management SaaS application built with Next.js 15, TypeScript, and Tailwind CSS.

**Built for [Digital Heroes](https://digitalheroes.co) Internship Task**

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?logo=tailwindcss)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-316192?logo=postgresql)

---

## ✨ Features

### 🏠 Public Landing Page
- Beautiful animated hero with gradient background
- Feature showcase section
- Customer testimonials
- Interactive FAQ accordion
- Lead capture form with real-time validation

### 📋 Lead Form
- Fields: Name, Email, Budget (dropdown), Message
- Client-side + server-side validation (Zod)
- 30-second duplicate submission prevention
- Success/error toast notifications
- Loading state animations

### 🔐 Authentication
- NextAuth v5 with Credentials provider
- Protected admin routes (middleware-based)
- JWT session strategy
- **Demo credentials:** `admin@demo.com` / `password123`

### 📊 Admin Dashboard
- Stats cards: Total Leads, New, Contacted, Closed
- Monthly submissions bar chart
- Status distribution pie chart
- Recent activity feed
- Responsive sidebar with mobile drawer
- Live clock
- Dark/light mode toggle
- Command palette (⌘K)

### 👥 Leads Management
- Responsive data table with sorting
- Search across name, email, budget, message
- Status filter (New / Contacted / Closed)
- Date range filter
- Pagination
- Color-coded status badges (Blue/Orange/Green)
- Lead detail modal
- Edit status modal
- Delete confirmation modal
- Copy email to clipboard
- CSV export
- Loading skeleton & empty states
- Breadcrumb navigation

### 🔒 Security
- Rate limiting (30s per IP+email)
- Input sanitization (HTML tag stripping)
- Zod validation on all inputs
- Protected API routes
- Auth middleware
- CSRF via NextAuth

### 🚀 Performance
- Server Components
- Optimized fonts (Inter)
- Lazy loading
- Debounced search
- Efficient Prisma queries with indexes

---

## 🏗 Architecture

```
leaddesk-mini/
├── prisma/
│   └── schema.prisma          # Lead model (PostgreSQL)
├── src/
│   ├── app/
│   │   ├── page.tsx            # Landing page
│   │   ├── layout.tsx          # Root layout (fonts, theme, SEO)
│   │   ├── globals.css         # Design system (glassmorphism, gradients)
│   │   ├── sitemap.ts          # Dynamic sitemap
│   │   ├── robots.ts           # Robots.txt
│   │   ├── (auth)/login/       # Login page
│   │   ├── admin/
│   │   │   ├── layout.tsx      # Dashboard shell (sidebar)
│   │   │   ├── page.tsx        # Dashboard overview
│   │   │   └── leads/page.tsx  # Leads management
│   │   └── api/
│   │       ├── auth/[...nextauth]/  # Auth endpoints
│   │       └── leads/
│   │           ├── route.ts         # POST + GET
│   │           ├── [id]/route.ts    # PATCH + DELETE
│   │           ├── export/route.ts  # CSV export
│   │           └── stats/route.ts   # Dashboard analytics
│   ├── components/
│   │   ├── landing/            # Hero, Features, Testimonials, FAQ, LeadForm, Footer
│   │   ├── admin/              # Sidebar, StatsCards, Charts, ActivityFeed, etc.
│   │   ├── shared/             # ThemeToggle, LoadingSkeleton, EmptyState
│   │   └── providers/          # ThemeProvider
│   ├── lib/
│   │   ├── prisma.ts           # Singleton client
│   │   ├── auth.ts             # NextAuth config
│   │   ├── auth.config.ts      # Edge-safe auth
│   │   ├── validations.ts      # Zod schemas
│   │   ├── rate-limit.ts       # Rate limiter
│   │   └── utils.ts            # cn(), formatDate, sanitize
│   ├── hooks/
│   │   └── use-debounce.ts     # Debounce hook
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   └── middleware.ts           # Auth middleware
├── .env.example
├── .prettierrc
└── package.json
```

---

## 🛠 Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **UI** | Custom components with glassmorphism |
| **Animations** | Framer Motion |
| **Forms** | React Hook Form + Zod |
| **Charts** | Recharts |
| **Auth** | NextAuth v5 (Credentials) |
| **ORM** | Prisma 6 |
| **Database** | PostgreSQL (Supabase) |
| **Icons** | Lucide React |
| **Toasts** | Sonner |
| **Theme** | next-themes |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- npm
- A [Supabase](https://supabase.com) project (free tier works)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd leaddesk-mini

# Install dependencies
npm install --legacy-peer-deps

# Copy environment variables
cp .env.example .env
```

### Environment Variables

Edit `.env` with your Supabase credentials:

```env
# Supabase PostgreSQL
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres"

# NextAuth
NEXTAUTH_SECRET="your-secret-here"  # Generate: openssl rand -base64 32
NEXTAUTH_URL="http://localhost:3000"
```

### Database Setup

```bash
# Push schema to database
npx prisma db push

# (Optional) View database in Prisma Studio
npx prisma studio
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📡 API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/leads` | ❌ | Create a new lead |
| `GET` | `/api/leads` | ✅ | List leads (search, filter, paginate) |
| `PATCH` | `/api/leads/:id` | ✅ | Update lead status |
| `DELETE` | `/api/leads/:id` | ✅ | Delete a lead |
| `GET` | `/api/leads/export` | ✅ | Export leads as CSV |
| `GET` | `/api/leads/stats` | ✅ | Dashboard analytics data |

### Query Parameters (GET /api/leads)

| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `page` | number | 1 | Page number |
| `limit` | number | 10 | Items per page |
| `search` | string | — | Search term |
| `status` | enum | — | NEW, CONTACTED, CLOSED |
| `sortBy` | enum | createdAt | Sort field |
| `sortOrder` | enum | desc | asc or desc |
| `dateFrom` | string | — | Filter from date |
| `dateTo` | string | — | Filter to date |

---

## 🔐 Admin Credentials

| Field | Value |
|-------|-------|
| Email | `admin@demo.com` |
| Password | `password123` |

---

## 🚢 Deployment

### Vercel (Frontend)

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Supabase (Database)

1. Create project at [Supabase](https://supabase.com)
2. Copy connection strings to env vars
3. Run `npx prisma db push`

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘K` / `Ctrl+K` | Open command palette |
| `D` (in palette) | Go to Dashboard |
| `L` (in palette) | Go to Leads |

---

## 📄 License

MIT
