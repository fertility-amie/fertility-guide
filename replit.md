# Pregnancy Preparation Guide Web App

## Overview

This is a mobile-first web application designed for patient education in fertility/pregnancy preparation. The app provides medical information guidance with a warm, calm, and professional tone. It's built as a single-page application with a card-based UI that presents fertility treatment options (TI/IUI/IVF) and helps patients understand their current health status through simple numeric inputs (age, AMH levels).

The application title is "난임 치료 선택 가이드" (Infertility Treatment Selection Guide), serving as an educational tool to help patients prepare for pregnancy consultations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for smooth page transitions
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Design**: REST endpoints defined in `shared/routes.ts`
- **Development**: Hot module replacement via Vite middleware
- **Production**: Static file serving from compiled assets

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with type-safe schema definitions
- **Schema Location**: `shared/schema.ts` (shared between client/server)
- **Migrations**: Drizzle Kit (`npm run db:push`)

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components (shadcn/ui based)
    pages/        # Route components
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
  index.ts        # Entry point
  routes.ts       # API route handlers
  storage.ts      # Database operations
  db.ts           # Database connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle database schema
  routes.ts       # API route definitions with Zod schemas
```

### Key Design Decisions
1. **Shared Types**: Schema and route definitions in `shared/` ensure type safety across the full stack
2. **Korean Language UI**: Fonts configured for Korean text (Noto Sans KR, Jua)
3. **Mobile-First**: Optimized for mobile viewing with responsive card layouts
4. **Medical Tone**: UI designed to be calming and professional, avoiding anxiety-inducing language

## External Dependencies

### Database
- **PostgreSQL**: Primary database via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session storage in PostgreSQL

### UI Component Libraries
- **@radix-ui/***: Accessible UI primitives (dialogs, dropdowns, forms, etc.)
- **shadcn/ui**: Pre-built component library using Radix primitives
- **lucide-react**: Icon library

### Form & Validation
- **zod**: Schema validation for forms and API
- **react-hook-form**: Form state management
- **drizzle-zod**: Generate Zod schemas from Drizzle tables

### Build & Development
- **Vite**: Frontend build tool and dev server
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development

### Fonts (Google Fonts)
- Noto Sans KR (body text)
- Jua (display/headings - friendly Korean font)