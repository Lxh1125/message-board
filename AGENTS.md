# Agent Guidelines for MessageBoard Project

## Project Overview

This is a React + TypeScript + Vite message board application with Supabase backend. The app features user authentication, message posting, replies, and an admin panel. Key technologies include React Query for data fetching, React Router for routing, Tailwind CSS for styling, and Radix UI for accessible components.

## Build, Lint, and Test Commands

### Development

- `npm run dev` - Start development server with hot reload
- `npm run preview` - Preview production build locally

### Building and Linting

- `npm run build` - Run TypeScript compiler and build for production (runs `tsc && vite build`)
- `npm run lint` - Run ESLint on all TypeScript/TSX files with unused disable directive warnings
- `npm run format` - Format all source files with Prettier (supports ts, tsx, css, md)

### Type Checking

- `npx tsc --noEmit` - Run TypeScript compiler without emitting files to check for type errors
- `npx tsc` - Full TypeScript check (runs during build)

## Code Style Guidelines

### Imports and Module Organization

- Use absolute imports with `@/` prefix for source files (configured via tsconfig paths)
- Import order: React/core libraries → external dependencies → internal imports → UI components
- Group related imports together with blank lines between groups
- Use named exports for utilities and hooks, default exports for pages and layout components
- Example:
  ```typescript
  import { useState, useEffect } from "react";
  import { useQuery, useMutation } from "@tanstack/react-query";
  import { supabase } from "@/lib/supabase";
  import { toast } from "@/hooks/use-toast";
  import { Button } from "@/components/ui/button";
  ```

### TypeScript Conventions

- Enable strict mode in TypeScript configuration
- Define database types in `src/types/database.ts` following Supabase pattern with Row, Insert, Update types
- Use explicit types for function parameters and return values
- Create union types for string constants (e.g., `type UserRole = "user" | "admin"`)
- Use `interface` for object shapes, `type` for unions, intersections, and utility types
- Avoid `any` type; use `unknown` when type is uncertain and narrow with type guards

### Naming Conventions

- **Components**: PascalCase for component files and definitions (e.g., `MessageCard`, `Header`)
- **Hooks**: camelCase with `use` prefix (e.g., `useAuth`, `useMessages`)
- **Variables and Functions**: camelCase (e.g., `isLoading`, `handleSubmit`)
- **Constants**: SCREAMING_SNAKE_CASE for config constants (e.g., `RATE_LIMIT_WINDOW`)
- **Types and Interfaces**: PascalCase (e.g., `MessageWithUser`, `ButtonProps`)
- **CSS Classes**: Use Tailwind utility classes with kebab-case modifiers (e.g., `bg-primary`, `hover:bg-primary/90`)
- **Files**: camelCase for utilities and hooks, PascalCase for components and pages

### React Component Patterns

- Use functional components with TypeScript interfaces for props
- Destructure props directly in parameter signature
- Use React.forwardRef for components that need ref forwarding
- Prefer composition over prop drilling; use context for global state
- Keep components focused; extract reusable logic into custom hooks
- Example component structure:

  ```typescript
  interface ComponentNameProps {
    prop1: string;
    prop2?: number;
  }

  export default function ComponentName({ prop1, prop2 = 10 }: ComponentNameProps) {
    return <div>{prop1}</div>;
  }
  ```

### React Query Patterns

- Use `useQuery` for data fetching with proper query keys as arrays (e.g., `queryKey: ["messages", page]`)
- Use `useMutation` for state-changing operations with optimistic updates where appropriate
- Always handle errors in `onError` callback with toast notifications
- Invalidate related queries in `onSuccess` to refetch data
- Set `staleTime` and `retry` options in QueryClient default options
- Use `enabled` option for dependent queries

### Error Handling

- Define error messages centrally in `src/lib/constants.ts` under `ERROR_MESSAGES`
- Throw Supabase errors directly: `if (error) throw error;`
- Catch errors in mutation handlers and display user-friendly messages via toast
- Handle loading states with `isLoading`, `isPending`, and `isError` flags from React Query
- Show loading spinners using `lucide-react` icons (Loader2 with spin animation)
- Display error states with `AlertCircle` icon and retry button

### Form Handling

- Use `react-hook-form` with `zod` for validation schemas
- Display validation errors below each form field
- Disable submit button during submission with loading indicator
- Reset form after successful submission
- Use consistent patterns from existing pages (Login.tsx, Register.tsx)

### Styling with Tailwind CSS

- Use shadcn/ui component patterns from `src/components/ui/`
- Apply colors from design system tokens (e.g., `bg-primary`, `text-muted-foreground`)
- Use `hover:` and `focus:` states for interactive elements
- Apply `transition-*` classes for smooth animations
- Use responsive prefixes (`sm:`, `md:`, `lg:`) for mobile-first design
- Use `cn()` utility from `@/lib/utils` for conditional class merging

### UI Component Guidelines

- Use Radix UI primitives for accessible interactive components (Dialog, DropdownMenu, Toast)
- Follow shadcn/ui conventions for component structure and variants
- Use class-variance-authority (cva) for component variant definitions
- Wrap components with `forwardRef` when using Radix primitives
- Use `asChild` prop pattern for polymorphic components

### Database and API Patterns

- Define all Supabase table types in `src/types/database.ts` with Row, Insert, Update interfaces
- Use React Query hooks pattern (e.g., `useMessages`, `useCreateMessage`)
- Each data operation should have dedicated hook with proper error handling
- Always check authentication state before protected operations
- Handle rate limiting in API layer with messages from `ERROR_MESSAGES`

### File and Directory Structure

- `src/components/` - Reusable UI components (ui/ for shadcn, others for feature components)
- `src/pages/` - Page components routed by React Router
- `src/hooks/` - Custom React hooks (useAuth.ts, useMessages.ts, useReplies.ts)
- `src/lib/` - Utilities, constants, Supabase client
- `src/types/` - TypeScript type definitions
- `supabase/` - Database schema and migration files

### State Management

- Use React Query for server state (caching, invalidation, loading states)
- Use local component state with `useState` for UI state
- Use `useNavigate` from React Router for navigation
- Avoid global state libraries; React Query suffices for this project

### Code Quality

- No unused imports or variables (eslint will warn)
- Add `key` prop when mapping arrays
- Use strict equality checks for primitives
- Handle all TypeScript cases in switch statements (no fallthrough)
- Keep functions small and focused on single responsibility
- Use early returns to reduce nesting

### Internationalization

- This project uses Chinese (zh-CN) for all user-facing text
- Maintain consistency in terminology (e.g., "留言" for messages, "发布" for publish)
- Use `ERROR_MESSAGES` constants for consistent error display

### Performance Considerations

- Use React Query caching to reduce API calls
- Implement pagination for lists (useMessages with page parameter)
- Lazy load routes and components where beneficial
- Use `memo` for expensive computations in render
- Optimize images with proper sizing
