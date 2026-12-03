# Team Kazeko Website

## Overview

A modern, professional one-page responsive website for Team Kazeko, an F1 in Schools / STEM Racing team. The site features a dark, high-contrast motorsport-inspired design with cyan accents, smooth animations, and a mobile-friendly layout. Built as a full-stack TypeScript application with React frontend and Express backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design tokens for Team Kazeko branding (cyan #17dfd4, pine green #01796f, black background)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for scroll animations and reveal effects
- **Smooth Scrolling**: react-scroll for section navigation
- **State Management**: TanStack React Query for server state and data fetching
- **Forms**: React Hook Form with Zod validation
- **Typography**: Google Fonts (Montserrat for headings, Oxanium for technical text, Open Sans for body)

### Backend Architecture
- **Framework**: Express 5 on Node.js with TypeScript
- **API Design**: RESTful endpoints defined in shared routes module with Zod schemas for type safety
- **Database Access**: Drizzle ORM for type-safe database queries
- **Build System**: Vite for frontend bundling, esbuild for server bundling
- **Development**: tsx for TypeScript execution, Vite dev server with HMR

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Tables**: 
  - `team_members` - Team member profiles with name, role, bio, image
  - `car_phases` - Car development phases with descriptions and asset URLs
  - `messages` - Contact form submissions
- **Migrations**: Drizzle Kit for schema migrations (`npm run db:push`)

### Shared Code
- **Location**: `shared/` directory contains code used by both client and server
- **Routes**: `shared/routes.ts` defines API endpoints with Zod schemas for input/output validation
- **Schema**: `shared/schema.ts` exports Drizzle table definitions and insert schemas
- **Type Safety**: Zod schemas ensure consistent validation between frontend and backend

### Build and Deployment
- **Development**: `npm run dev` runs the full stack with hot reloading
- **Production Build**: `npm run build` creates optimized bundles in `dist/`
- **Static Serving**: Production server serves built frontend from `dist/public`

## External Dependencies

### Database
- PostgreSQL database (connection via `DATABASE_URL` environment variable)
- Drizzle ORM with `drizzle-kit` for migrations
- `connect-pg-simple` for session storage (if sessions are needed)

### UI Component Libraries
- Radix UI primitives (accordion, dialog, dropdown, etc.)
- shadcn/ui component system
- Lucide React for icons
- Embla Carousel for image galleries
- Vaul for drawer components
- cmdk for command palette

### Animation and Interaction
- Framer Motion for animations
- react-scroll for smooth scrolling navigation
- react-day-picker for calendar components

### Form Handling
- React Hook Form for form state management
- @hookform/resolvers for Zod integration
- Zod for schema validation

### Styling
- Tailwind CSS with PostCSS and Autoprefixer
- class-variance-authority for component variants
- clsx and tailwind-merge for class composition