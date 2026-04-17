# Architecture Overview

This document provides a comprehensive overview of the architectural decisions and patterns used in this boilerplate.

## Design Principles

### 1. Feature-Based Architecture

Code is organized by features (business capabilities) rather than technical layers. This approach, inspired by bulletproof-react, provides:

- **Better Scalability**: Easy to add, remove, or modify features
- **Clear Boundaries**: Each feature is self-contained
- **Team Collaboration**: Multiple developers can work on different features independently
- **Code Discovery**: Related code is co-located

### 2. Separation of Concerns

Each part of the application has a clear responsibility:

- **Components**: UI rendering and user interaction
- **Hooks**: Reusable logic and side effects
- **API Layer**: Data fetching and mutations
- **Stores**: Client-side state management
- **Types**: Type definitions and interfaces

### 3. Type Safety

TypeScript is used throughout with strict mode enabled to catch errors at compile time and provide better IDE support.

## Application Layers

### Presentation Layer (Components)

```
src/components/
├── ui/              # Base UI components (shadcn)
├── layout/          # Layout components
└── providers/       # Context providers
```

**Responsibilities:**
- Render UI
- Handle user interactions
- Compose other components
- Use hooks for logic

**Rules:**
- Components should be pure when possible
- Business logic should be in hooks or stores
- API calls should be through query hooks

### Business Logic Layer (Features)

```
src/features/{feature-name}/
├── api/             # API calls and query hooks
├── components/      # Feature components
├── hooks/           # Feature hooks
├── stores/          # Feature state
├── types/           # Feature types
└── index.ts         # Public exports
```

**Responsibilities:**
- Implement business rules
- Manage feature state
- Coordinate data flow
- Expose public API

**Rules:**
- Keep internal implementation private
- Export only what's needed outside the feature
- Use TypeScript for type safety

### Data Layer (API & State)

#### Server State (TanStack Query)

Handles all server-side data:
- Fetching data from APIs
- Caching responses
- Synchronizing with server
- Optimistic updates

#### Client State (Zustand)

Manages client-side state:
- UI state (modals, forms)
- User preferences
- Local app state

### Infrastructure Layer

```
src/lib/
├── api-client.ts    # HTTP client configuration
└── utils.ts         # Utility functions
```

**Responsibilities:**
- HTTP client setup
- Error handling
- Common utilities
- Third-party integrations

## Data Flow

```mermaid
graph TB
    User[User Interaction]
    Component[React Component]
    Hook[Custom Hook]
    Query[TanStack Query]
    Store[Zustand Store]
    API[API Client]
    Server[Backend Server]
    
    User -->|interacts| Component
    Component -->|uses| Hook
    Component -->|reads| Store
    Hook -->|manages| Query
    Hook -->|updates| Store
    Query -->|calls| API
    API -->|requests| Server
    Server -->|responds| API
    API -->|returns| Query
    Query -->|updates| Component
```

## Routing

TanStack Start uses file-based routing:

```
src/routes/
├── __root.tsx       # Root layout
├── index.tsx        # Home page (/)
└── about.tsx        # About page (/about)
```

**Features:**
- Type-safe navigation
- Automatic code splitting
- Nested layouts
- Server functions

## Error Handling

### Client-Side Errors

1. **Error Boundaries**: Catch React component errors
2. **Query Error Handling**: TanStack Query handles API errors
3. **Form Validation**: Handled at form level

### Server-Side Errors

1. **API Client**: Centralized error handling
2. **Status Codes**: Proper HTTP status codes
3. **Error Messages**: User-friendly error messages

## Performance Optimization

### Code Splitting

- Route-based splitting (automatic with TanStack Start)
- Component-level splitting with `React.lazy()`
- Feature-level boundaries

### Caching Strategy

- TanStack Query cache configuration
- Stale-while-revalidate pattern
- Cache invalidation on mutations

### Bundle Size

- Tree-shaking enabled
- Import only what you need
- Monitor bundle size with build tools

## Security Considerations

### Client-Side

- XSS protection through React
- CSRF tokens for mutations
- Input validation and sanitization

### Environment Variables

- Prefix client variables with `VITE_`
- Never expose secrets to client
- Use server functions for sensitive operations

## Testing Strategy

### Unit Tests

- Test business logic in hooks
- Test utility functions
- Test state management

### Integration Tests

- Test feature workflows
- Test API integration
- Test component interactions

### E2E Tests

- Test critical user flows
- Test cross-feature interactions

## Scalability Considerations

### Adding New Features

1. Create feature directory
2. Implement feature components
3. Add API layer with query hooks
4. Export public API from index.ts

### Code Organization

- Keep features independent
- Share code through `src/lib` and `src/components`
- Use TypeScript for contracts between features

### Performance

- Lazy load features when possible
- Use server components for static content
- Optimize images and assets

## Best Practices

1. **Keep Features Small**: Break large features into smaller modules
2. **Single Responsibility**: Each file should have one clear purpose
3. **Consistent Naming**: Follow established naming conventions
4. **Document Complex Logic**: Add comments for non-obvious code
5. **Type Everything**: Avoid `any` types
6. **Test Critical Paths**: Write tests for important features
7. **Review Regularly**: Refactor as the codebase evolves

## Technology Choices

### Why TanStack Start?

- Fullstack React framework
- File-based routing
- Server functions
- Type-safe by default
- Great developer experience

### Why Zustand?

- Simple API
- No boilerplate
- TypeScript support
- DevTools integration
- Small bundle size

### Why TanStack Query?

- Industry standard for server state
- Automatic caching
- Background updates
- Optimistic updates
- DevTools

### Why shadcn/ui?

- Accessible components
- Customizable
- Copy-paste approach (no package lock-in)
- Built on Radix UI
- Tailwind CSS integration

### Why Bun?

- Fast package installation
- Fast runtime
- Built-in TypeScript support
- All-in-one toolkit
- Node.js compatible
