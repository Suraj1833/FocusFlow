# FocusFlow - JIRA Task Focus App

## Overview

FocusFlow is a productivity application designed for junior software professionals to combat procrastination by presenting exactly one focused task per day from their JIRA tickets. The app breaks down complex tasks into AI-generated microtasks with time estimates, tracks daily progress, and maintains a streak counter to build consistent work habits. The application features a clean onboarding flow, a minimal dashboard interface, and seamless task management with confirmation dialogs for task switching.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks with localStorage for persistence, TanStack Query for server state
- **UI Components**: Custom component library built on Radix UI primitives with shadcn/ui styling
- **Styling**: Tailwind CSS with custom design system based on Linear/Notion aesthetics
- **Animations**: Framer Motion for smooth transitions and micro-interactions

### Component Design System
- **Layout System**: Tailwind spacing units (2, 4, 6, 8, 12, 16) for consistent spacing
- **Color Palette**: JIRA Blue (#217 91% 59%), Focus Green (#142 71% 45%), Warning Red (#0 84% 60%)
- **Typography**: Inter as primary font, JetBrains Mono for ticket numbers
- **Theme Support**: Light/dark mode with CSS custom properties

### Backend Architecture
- **Server**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Storage Layer**: Abstract storage interface with in-memory implementation for development
- **API Design**: RESTful endpoints with /api prefix for clear separation

### Data Models
- **Users**: Basic profile information (username, password)
- **Tickets**: JIRA ticket data with AI scoring system (key, title, priority, type, status, score factors)
- **Microtasks**: AI-generated subtasks with time estimates and completion tracking

### Key Features Implementation
- **Focus Algorithm**: AI scoring system based on priority, due dates, effort estimation, and context
- **Progress Tracking**: Real-time microtask completion with animated progress bars
- **Streak System**: Daily completion tracking stored in localStorage
- **Park Confirmation**: Modal dialogs for task switching with remaining task warnings
- **Auto-advance**: Automatic progression through subtasks within parent tickets

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database connectivity for production
- **drizzle-orm**: Type-safe database ORM with PostgreSQL dialect
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/react-***: Headless UI components for accessibility and behavior
- **framer-motion**: Animation library for smooth UI transitions
- **wouter**: Lightweight routing solution for React

### Development Tools
- **vite**: Fast build tool with HMR support
- **typescript**: Type safety across frontend and backend
- **tailwindcss**: Utility-first CSS framework
- **@replit/vite-plugin-***: Replit-specific development enhancements

### UI Components
- **lucide-react**: Icon library for consistent iconography
- **class-variance-authority**: Type-safe component variant management
- **tailwind-merge**: Intelligent Tailwind class merging
- **react-confetti**: Celebration animations for streak achievements

### Backend Services
- **connect-pg-simple**: PostgreSQL session store for Express
- **date-fns**: Date manipulation and formatting utilities
- **zod**: Runtime type validation for API endpoints

The application uses a mock JIRA integration during development with plans for real JIRA API integration in production. The AI task breakdown feature is currently implemented with mock data generation.