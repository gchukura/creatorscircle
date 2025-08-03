# CreatorsCircle - AI-Powered YouTube Creator Tools Platform

## Overview

CreatorsCircle is a comprehensive AI-powered platform designed to help YouTube creators optimize their content and grow their channels. The application features 12 specialized tools organized in a 3x4 grid layout, covering everything from content generation to analytics and performance tracking. The platform combines AI-powered content creation (using Anthropic Claude) with YouTube data integration to provide creators with actionable insights and automated content optimization.

## Recent Changes (January 2025)

- **SEO URL Structure Update**: Migrated from `/tools/[tool-name]` to `/youtube-[tool-name]` for better keyword targeting
- **Contact Form Integration**: Successfully implemented Google Sheets integration for contact form submissions 
- **Enhanced SEO Implementation**: Added comprehensive meta tags, Open Graph tags, and Google Analytics integration
- **URL Structure**: All 12 tools now use YouTube-focused URLs for improved search engine optimization

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite for build tooling
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Custom component library built on Radix UI primitives with Tailwind CSS
- **State Management**: TanStack React Query for server state management
- **Styling**: Tailwind CSS with CSS custom properties for theming and brand colors
- **SEO**: React Helmet Async for meta tag management

The frontend follows a component-based architecture with reusable UI components (`ToolCard`, `ToolForm`, `ResultsDisplay`) and a clean separation between pages and layout components. The design system uses a card-based layout with distinct color coding for different tool categories.

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API structure with dedicated routes for each tool
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Validation**: Zod for request/response validation
- **Development Setup**: Vite middleware integration for development hot-reloading

The backend implements a modular route structure with shared schema definitions and centralized error handling. Each tool has its own dedicated API endpoint with proper input validation.

### Data Storage Solutions
- **Primary Database**: PostgreSQL (via Neon Database serverless)
- **ORM**: Drizzle ORM with TypeScript-first schema definitions
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **Development Storage**: In-memory storage fallback for development environments

The database schema is defined in a shared directory accessible to both frontend and backend, ensuring type safety across the application.

### Authentication and Authorization
The application implements a session-based authentication system with PostgreSQL session storage. User management includes basic CRUD operations with username-based identification and secure session handling.

## External Dependencies

### AI Integration
- **Anthropic Claude API**: Primary AI service for content generation using Claude Sonnet 4 model
- **Content Generation**: Powers 8 of the 12 tools including title generation, description writing, script creation, hashtag generation, and keyword research

### YouTube Integration
- **YouTube Data API v3**: Provides access to YouTube video metadata, statistics, and channel information
- **Video Analysis**: Enables transcript extraction, video summarization, tag extraction, and channel auditing
- **Analytics Data**: Supports rank tracking and earnings calculation features

### UI and Development Tools
- **Radix UI**: Complete set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Replit Integration**: Development environment integration with cartographer and runtime error handling
- **Font Awesome**: Icon library for tool card icons

### Database and Infrastructure
- **Neon Database**: Serverless PostgreSQL database provider
- **Vercel**: Deployment platform (via Replit integration)
- **ESBuild**: Fast JavaScript bundler for production builds

The application is designed to be deployed on Vercel with automatic builds triggered from the Replit environment, providing a seamless development-to-production workflow.