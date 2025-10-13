# Water Delivery Application

## Overview

This is a mobile-first water delivery application built with React, Express, and PostgreSQL. The application enables users to browse water products, place orders, manage subscriptions, and track deliveries - similar to hyperlocal delivery platforms like Swiggy and Dunzo. The system features phone-based OTP authentication, cart management, address handling, and subscription scheduling for recurring water deliveries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React with TypeScript
- **UI Library:** Radix UI components with shadcn/ui styling system
- **Styling:** Tailwind CSS with custom design tokens
- **Routing:** Wouter (lightweight client-side routing)
- **State Management:** TanStack React Query for server state, React Context for authentication
- **Form Handling:** React Hook Form with Zod validation

**Design System:**
- Mobile-first responsive design inspired by Swiggy/Dunzo
- Custom color palette: Primary Blue (#0066CC), Secondary Aqua (#00B8D4), Ice Blue backgrounds
- Typography: Poppins for headers/buttons, Inter for body text
- Component library built on Radix UI primitives for accessibility
- Tailwind custom spacing units (2, 3, 4, 6, 8, 12, 16, 20)

**Key Features:**
- Bottom navigation for mobile-optimized UX
- Protected routes with authentication guards
- Real-time cart badge updates
- Toast notifications for user feedback
- Skeleton loading states

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with Express
- **Language:** TypeScript with ES modules
- **ORM:** Drizzle ORM
- **Database Driver:** Neon serverless PostgreSQL driver
- **Session Management:** connect-pg-simple (PostgreSQL session store)

**API Design:**
- RESTful API endpoints under `/api` prefix
- Modular route registration system
- Centralized error handling middleware
- Request/response logging for API calls
- JSON-based communication

**Storage Layer:**
- Interface-based storage abstraction (IStorage)
- Separation of concerns between routes and data access
- Support for both in-memory (development) and PostgreSQL (production) storage

### Database Schema

**Core Entities:**
1. **Users** - Phone-based user accounts with optional name/email
2. **OTP Verifications** - Time-limited OTP codes for authentication
3. **Categories** - Product categorization with slugs and images
4. **Products** - Water products with size, price, stock status, subscription support
5. **Addresses** - User delivery addresses with default flag
6. **Cart Items** - Shopping cart with user-product-quantity relationships
7. **Orders** - Order tracking with status, delivery slots, addresses
8. **Order Items** - Line items for orders
9. **Subscriptions** - Recurring delivery schedules with frequency and status

**Key Design Decisions:**
- UUID primary keys using PostgreSQL's `gen_random_uuid()`
- Phone numbers as unique identifiers for users (max 15 chars)
- Decimal type for prices (precision 10, scale 2)
- Timestamp tracking with `defaultNow()` for audit trails
- Boolean flags for feature toggles (isPopular, isSubscribable, inStock)
- Status enums managed at application level

### Authentication System

**Phone-Based OTP Flow:**
1. User enters phone number
2. System generates 6-digit OTP with 10-minute expiration
3. OTP stored in database with verification status
4. User enters OTP for verification
5. On success, user session created and stored in localStorage
6. AuthContext provides user state across application

**Session Management:**
- Client-side session storage using localStorage
- User object stored as JSON
- Protected routes check authentication status
- Logout clears both context and localStorage

### External Dependencies

**Database:**
- **Neon Serverless PostgreSQL** - Serverless PostgreSQL database
- **Drizzle ORM** - Type-safe ORM with schema inference
- **Drizzle Kit** - Schema migrations and management

**UI Components:**
- **Radix UI** - Headless accessible component primitives (20+ components)
- **Tailwind CSS** - Utility-first CSS framework
- **Class Variance Authority** - Component variant management
- **Lucide React** - Icon library

**Development Tools:**
- **Vite** - Build tool and dev server with HMR
- **TypeScript** - Type safety across frontend and backend
- **ESBuild** - Production bundling for server code
- **Replit Plugins** - Development banner, error overlay, cartographer

**Form & Validation:**
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **@hookform/resolvers** - Zod integration with React Hook Form

**Additional Libraries:**
- **date-fns** - Date manipulation and formatting
- **embla-carousel-react** - Touch-friendly carousels
- **cmdk** - Command palette/search interface
- **wouter** - Lightweight routing (alternative to React Router)
- **nanoid** - Unique ID generation