# TradeSight Analytics

**Repository:** https://github.com/vulct174/react-tradesight-analytics

A modern React SPA (Single Page Application) for trading analytics. The application allows users to connect trading accounts, track P&L (Profit & Loss), and view trading statistics.

## Screenshots

### Homepage
![Homepage](screenshots/homepage.png)

### Client Dashboard
![Client Dashboard](screenshots/client-dashboard.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

## Key Features

- 🔐 **Authentication** - Email/password login with Supabase Auth
- 📊 **Dashboard** - P&L charts, stats cards, recent trades
- 💼 **Account Management** - Connect multiple trading accounts
- 👤 **Admin Panel** - User management for administrators
- 🌙 **Dark Mode** - Class-based dark mode support
- 📱 **Responsive** - Mobile-friendly design

## Technology Stack

### Frontend Core
- **React** 18.3.1 - UI Library
- **TypeScript** 5.8.3 - Type Safety
- **Vite** 5.4.19 - Build Tool & Dev Server
- **Tailwind CSS** 3.4.17 - Utility-first CSS

### UI Components
- **shadcn/ui** - Component Library (Radix UI primitives)
- **Lucide React** - Icon Library
- **Recharts** 2.15.4 - Charts & Data Visualization

### State Management & Data
- **React Router DOM** 6.30.1 - Client-side Routing
- **TanStack React Query** 5.83.0 - Server State Management
- **React Hook Form** 7.61.1 - Form Handling
- **Zod** 3.25.76 - Schema Validation

### Backend
- **Supabase** 2.90.1 - Backend as a Service (PostgreSQL, Auth, Storage)

## Project Structure

```
src/
├── components/          # React components
│   ├── accounts/       # Trading account management
│   ├── admin/          # Admin panel components
│   ├── auth/           # Authentication forms
│   ├── dashboard/      # Dashboard widgets & charts
│   ├── layout/         # Navigation & layout
│   └── ui/             # shadcn/ui components (50+)
├── hooks/              # Custom React hooks
│   ├── useAuth.tsx     # Authentication hook
│   ├── use-toast.ts    # Toast notifications
│   └── use-mobile.tsx  # Mobile detection
├── integrations/       # Backend integrations
│   └── supabase/       # Supabase client & types
├── lib/                # Utility functions
├── pages/              # Route pages
│   ├── Index.tsx       # Landing page
│   ├── Auth.tsx        # Authentication
│   ├── Dashboard.tsx   # User dashboard
│   ├── Accounts.tsx    # Account management
│   └── Admin.tsx       # Admin panel
└── test/               # Test files
```

## Database Schema (Supabase PostgreSQL)

| Table | Description |
|-------|-------------|
| `profiles` | User profile information |
| `user_roles` | Role-based access control (admin/user) |
| `trading_accounts` | Connected broker accounts |
| `trades` | Individual trade records |
| `daily_pnl` | Aggregated daily P&L data |

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/vulct174/react-tradesight-analytics.git
cd react-tradesight-analytics

# Install dependencies
npm install

# Start development server (port 8080)
npm run dev
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=<supabase-project-url>
VITE_SUPABASE_PUBLISHABLE_KEY=<supabase-anon-key>
VITE_SUPABASE_PROJECT_ID=<supabase-project-id>
```

## Development Commands

```bash
# Start development server (port 8080)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Lint code
npm run lint
```

## Code Conventions

- **Styling:** Tailwind CSS utility classes with `cn()` helper
- **Components:** Functional components with TypeScript
- **State:** React Context for auth, local state for UI
- **Forms:** React Hook Form + Zod validation
- **Data Fetching:** Direct Supabase queries with RLS

## Path Aliases

```typescript
// tsconfig paths
"@/*" → "./src/*"

// Usage
import { Button } from "@/components/ui/button"
```

## License

MIT
