# FranchiseHub

## Overview

FranchiseHub is a Korean-language franchise and partner facility directory platform. It enables users to browse, search, and register various facility types including restaurants, hotels, cultural venues, and service providers. The application supports facility filtering by region and name, view count tracking, and provides a clean corporate-style interface designed for trustworthiness.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state caching and synchronization
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for smooth UI transitions
- **Form Handling**: React Hook Form with Zod resolver for validation
- **Build Tool**: Vite with path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful endpoints under /api prefix
- **Validation**: Zod schemas shared between client and server via @shared/routes.ts
- **Development**: tsx for TypeScript execution, Vite middleware for HMR

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema validation
- **Schema Location**: shared/schema.ts (shared between frontend and backend)
- **Migrations**: Drizzle Kit with migrations output to /migrations directory

### Key Design Patterns
1. **Shared Types**: Schema definitions and route contracts in /shared directory ensure type safety across the stack
2. **Storage Interface**: IStorage interface in server/storage.ts abstracts database operations
3. **Component Library**: shadcn/ui components in client/src/components/ui/ provide consistent styling
4. **Query Hooks**: Custom hooks in client/src/hooks/ wrap React Query for data fetching

### Directory Structure
```
├── client/           # React frontend application
│   └── src/
│       ├── components/   # UI components and feature components
│       ├── hooks/        # Custom React hooks
│       ├── lib/          # Utilities and query client
│       └── pages/        # Route page components
├── server/           # Express backend
├── shared/           # Shared types, schemas, and route definitions
├── migrations/       # Database migration files
└── script/           # Build scripts
```

## External Dependencies

### Database
- **PostgreSQL**: Primary database accessed via DATABASE_URL environment variable
- **connect-pg-simple**: Session storage for Express sessions (available but not currently implemented)

### UI/UX Libraries
- **Radix UI**: Headless component primitives (dialogs, dropdowns, forms, etc.)
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel component
- **date-fns**: Date formatting utilities

### Development Tools
- **Replit Plugins**: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner for Replit-specific development features
- **esbuild**: Production bundling for server code

### Fonts
- Noto Sans KR (Korean support)
- Inter (Latin fallback)
- Loaded via Google Fonts CDN