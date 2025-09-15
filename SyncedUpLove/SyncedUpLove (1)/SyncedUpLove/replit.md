# SyncedUp - Astrological Compatibility Platform

## Overview

SyncedUp is a full-stack web application that calculates and displays astrological compatibility between two people. The platform combines ancient astrological wisdom with modern web technology to provide personalized relationship insights, daily horoscopes, and improvement suggestions based on zodiac sign compatibility.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Styling**: Tailwind CSS with shadcn/ui component library
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion for smooth transitions and interactions

### Backend Architecture
- **Runtime**: Node.js 20 with TypeScript
- **Framework**: Express.js for REST API endpoints
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Management**: connect-pg-simple for PostgreSQL session storage
- **Development**: tsx for TypeScript execution in development

### Build and Deployment
- **Development**: Vite dev server with hot module replacement
- **Production Build**: Vite for client-side, esbuild for server-side bundling
- **Deployment Target**: Replit autoscale deployment
- **Port Configuration**: Internal port 5000, external port 80

## Key Components

### Data Models
- **Users**: Basic user authentication system with username/password
- **Person**: Individual profiles with birth details (name, gender, date/time/place of birth)
- **Compatibility**: Calculated compatibility scores between two people with breakdown by category

### API Endpoints
- **POST /api/compatibility**: Calculates compatibility between two people based on their astrological profiles
- Returns detailed compatibility analysis including overall score and category-specific scores

### Frontend Pages
- **Home**: Landing page with compatibility calculation form
- **About**: Information about the platform and its mission
- **Horoscopes**: Daily horoscope readings for all zodiac signs
- **Contact**: Contact form for user inquiries

### Core Features
- **Multi-step Form**: Guided input collection for two people's birth information
- **Real-time Validation**: Zod schema validation for all user inputs
- **Compatibility Calculation**: Advanced astrological algorithms considering multiple factors
- **Responsive Design**: Mobile-first design with adaptive layouts
- **Accessibility**: WCAG-compliant components using Radix UI primitives

## Data Flow

1. **User Input**: Users provide birth information through a multi-step form
2. **Validation**: Client-side validation using Zod schemas before submission
3. **API Processing**: Server calculates compatibility using astrological algorithms
4. **Result Display**: Formatted results with visual compatibility scores and suggestions
5. **Persistent Storage**: Optional storage of person profiles and compatibility results

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connectivity
- **drizzle-orm**: Type-safe ORM for database operations
- **@tanstack/react-query**: Server state management and caching
- **@hookform/resolvers**: Form validation integration
- **date-fns**: Date manipulation and formatting

### UI Dependencies
- **@radix-ui/***: Complete set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **framer-motion**: Animation library for React
- **lucide-react**: Consistent icon library

### Development Dependencies
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production
- **drizzle-kit**: Database migration and schema management

## Deployment Strategy

### Development Environment
- **Command**: `npm run dev` - Starts development server with hot reload
- **Database**: Requires DATABASE_URL environment variable for Neon connection
- **Port**: Runs on port 5000 with Vite dev server middleware

### Production Deployment
- **Build Process**: 
  1. `npm run build` - Builds client assets and server bundle
  2. Client assets output to `dist/public`
  3. Server bundle output to `dist/index.js`
- **Runtime**: `npm run start` - Runs production server
- **Platform**: Replit autoscale deployment with automatic scaling

### Database Management
- **Schema**: Defined in `shared/schema.ts` using Drizzle ORM
- **Migrations**: Managed via `drizzle-kit push` command
- **Connection**: Serverless PostgreSQL via Neon with connection pooling

## Changelog

```
Changelog:
- June 16, 2025. Initial setup
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```