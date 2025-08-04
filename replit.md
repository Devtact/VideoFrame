# Video Frame Application

## Overview

Video Frame is a digital video display application designed to transform any display into a beautiful digital video frame. The application provides continuous video playback with ambient display capabilities, perfect for digital art displays, ambient video loops, and creating atmospheric environments.

The application is built as a full-stack web application with a React frontend and Express backend, featuring video upload, management, and customizable playback settings. It's designed for users who want to create digital art displays or ambient video environments with minimal interaction once configured.

## Recent Updates (August 2025)

✓ **Application Successfully Deployed**: Core video frame functionality implemented and tested
✓ **Single Control Bar**: Resolved duplicate video control issue - clean floating controls that auto-hide
✓ **Video Upload System**: Drag-and-drop upload working with MP4, WebM, MOV support up to 500MB
✓ **Settings Management**: Persistent settings with video library, display options, and playback controls
✓ **Dark Minimalist Theme**: Implemented user-requested color scheme with black/dark grey interface
✓ **Auto-Loop Playback**: Videos automatically loop continuously as requested
✓ **TypeScript Fixes**: Resolved all compilation errors for smooth application startup

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Tailwind CSS with shadcn/ui components for a modern dark theme
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type safety

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API architecture for video and settings management
- **File Handling**: Multer middleware for video file uploads with validation
- **Development**: Hot reload setup with Vite integration for seamless development

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Cloud Database**: Neon serverless PostgreSQL for production deployment
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Local Fallback**: In-memory storage implementation for development without database

### Authentication and Authorization
- **Current State**: No authentication system implemented
- **Session Management**: Express session configuration present but not actively used
- **Architecture Ready**: Session storage configured with PostgreSQL backend for future auth implementation

### Video Management System
- **Upload System**: Supports MP4, WebM, and QuickTime formats with 500MB file size limit
- **Storage**: Local file system storage in uploads directory
- **Validation**: MIME type validation and file size restrictions
- **Metadata**: Automatic extraction of video dimensions, duration, and file information
- **Serving**: Static file serving for uploaded videos through Express

### Settings and Configuration
- **Persistent Settings**: Database-backed settings system with key-value storage
- **Default Configuration**: Auto-initialization of default settings for video playback
- **Real-time Updates**: Live settings updates without page refresh using React Query
- **Settings Categories**: Playback controls, display options, and system preferences

### Development and Build Process
- **Development Mode**: Vite dev server with HMR and Express API integration
- **Production Build**: Client build to static files, server bundle with esbuild
- **Type Safety**: Shared TypeScript types between client and server
- **Code Quality**: TSConfig with strict mode and comprehensive type checking

### External Dependencies

- **Database Provider**: Neon (serverless PostgreSQL)
- **UI Components**: Radix UI primitives for accessible component foundation
- **File Upload**: Multer for multipart form handling
- **Video Processing**: Browser-native video element handling (no external video processing)
- **Development Tools**: 
  - Vite for fast development and building
  - Drizzle Kit for database operations
  - ESBuild for server-side bundling
- **Styling**: Tailwind CSS with custom CSS variables for theming

The application architecture prioritizes simplicity and reliability, using well-established patterns and libraries. The modular design allows for easy extension of features while maintaining a clean separation between frontend display logic and backend media management.