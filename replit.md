# Overview

StayEasy is a comprehensive accommodation platform designed specifically for students, travelers, and professionals seeking hostels, PGs (Paying Guest accommodations), and co-living spaces. The application provides a modern, user-friendly interface for browsing, booking, and managing accommodations with integrated payment processing through Stripe.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built using **React 18** with **TypeScript** for type safety and developer experience. The application uses **Vite** as the build tool for fast development and optimized production builds. **Wouter** handles client-side routing, providing a lightweight alternative to React Router.

**State Management**: TanStack Query (React Query) manages server state, caching, and API interactions. This eliminates the need for complex state management libraries while providing excellent data synchronization and background updates.

**UI Framework**: The interface is built with **shadcn/ui** components, which are based on Radix UI primitives. This provides accessible, customizable components with consistent design patterns. **Tailwind CSS** handles styling with a custom design system that includes CSS variables for theming.

## Backend Architecture
The server runs on **Node.js** with **Express.js** as the web framework. The application follows a **RESTful API** design pattern with clear separation of concerns between routes, storage, and business logic.

**Authentication**: Implements **Replit Auth** using OpenID Connect (OIDC) for secure user authentication. Session management is handled through express-session with PostgreSQL-backed session storage for persistence across server restarts.

**API Structure**: Routes are organized by feature (properties, bookings, reviews, auth) with consistent error handling and request/response patterns. All API endpoints follow `/api/*` convention with proper HTTP status codes and JSON responses.

## Data Storage
**Database**: Uses **PostgreSQL** as the primary database with **Drizzle ORM** for type-safe database operations. The schema includes tables for users, properties, bookings, reviews, and sessions.

**Schema Design**: The database follows a relational model with proper foreign key relationships:
- Users table stores authentication and profile information
- Properties table contains accommodation details with host relationships
- Bookings table manages reservations with references to users and properties
- Reviews table enables rating and feedback systems
- Sessions table handles authentication state persistence

**Database Connectivity**: Uses **Neon Database** (serverless PostgreSQL) with connection pooling for optimal performance and scalability.

## Payment Integration
**Stripe Integration**: Implements secure payment processing with Stripe Elements for PCI-compliant payment forms. The system supports payment intents, customer management, and subscription handling for recurring payments.

**Payment Flow**: Users can create bookings that generate payment intents, complete payments through Stripe's secure checkout, and receive confirmation upon successful transactions.

# External Dependencies

## Core Framework Dependencies
- **React 18** with TypeScript for the frontend application
- **Express.js** for the backend web server
- **Vite** for build tooling and development server
- **Node.js** runtime environment

## Database and ORM
- **PostgreSQL** (via Neon Database) for data persistence
- **Drizzle ORM** for type-safe database operations and migrations
- **@neondatabase/serverless** for serverless database connectivity

## Authentication
- **Replit Auth** using OpenID Connect for user authentication
- **Passport.js** with OpenID Connect strategy
- **express-session** with PostgreSQL session store

## UI and Styling
- **shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** for utility-first styling
- **Radix UI** for accessible component primitives
- **Lucide React** for consistent iconography

## State Management and API
- **TanStack Query (React Query)** for server state management
- **Wouter** for lightweight client-side routing
- **Zod** for runtime type validation and schema validation

## Payment Processing
- **Stripe** for secure payment processing
- **@stripe/stripe-js** and **@stripe/react-stripe-js** for frontend integration

## Development and Build Tools
- **TypeScript** for type safety across the entire application
- **ESBuild** for production server bundling
- **PostCSS** with Autoprefixer for CSS processing
- **Replit development tools** for enhanced development experience