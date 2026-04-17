# Medusa - Fullstack React Boilerplate

A production-ready, bulletproof React boilerplate built with TanStack Start, TypeScript, shadcn/ui, and Bun. Inspired by [bulletproof-react](https://github.com/alan2207/bulletproof-react), this boilerplate provides a solid foundation for building scalable fullstack applications.

## 🚀 Features

- **TanStack Start** - Fullstack React framework with file-based routing and server functions
- **TypeScript** - Full type safety with strict mode enabled
- **shadcn/ui** - Beautiful, accessible UI components built with Radix UI and Tailwind CSS
- **Bun** - Fast JavaScript runtime and package manager
- **TanStack Query** - Powerful data synchronization for server state
- **Zustand** - Lightweight state management for client state
- **Biome** - Fast linter and formatter
- **Feature-based architecture** - Code organized by features, not technical roles

## 📦 Quick Start

### Prerequisites

- [Bun](https://bun.sh) v1.0 or higher

### Installation

```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview
```

The development server will start at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/          # Shared components
│   ├── ui/             # shadcn/ui components
│   ├── layout/         # Layout components (Header, Footer, etc.)
│   └── providers/      # React context providers
├── features/           # Feature modules
│   └── example/
│       ├── api/        # API calls and query hooks
│       ├── components/ # Feature-specific components
│       ├── hooks/      # Feature-specific hooks
│       ├── stores/     # Feature-specific state
│       ├── types/      # Feature-specific types
│       └── index.ts    # Public API of the feature
├── hooks/              # Shared hooks
├── lib/                # Utility functions and configurations
│   ├── api-client.ts   # API client and TanStack Query setup
│   └── utils.ts        # Helper functions
├── routes/             # File-based routes (TanStack Start)
│   ├── __root.tsx      # Root layout with providers
│   └── index.tsx       # Home page
├── stores/             # Global state management
├── styles/             # Global styles
└── types/              # Global TypeScript types
```

## 🏗️ Architecture

### Feature-Based Structure

This boilerplate follows the bulletproof-react pattern of organizing code by features rather than technical roles. Each feature is self-contained and includes:

- **Components** - UI components specific to the feature
- **API Layer** - API calls and TanStack Query hooks
- **Hooks** - Custom hooks for the feature
- **Stores** - Feature-specific state management
- **Types** - TypeScript types and interfaces

**Benefits:**
- Better code organization and maintainability
- Easier to locate and modify feature-related code
- Clear boundaries between features
- Facilitates code reusability within features

### State Management

We use a hybrid approach to state management:

- **TanStack Query** - For server state (API data, caching, synchronization)
- **Zustand** - For client state (UI state, user preferences)

See [docs/state-management.md](docs/state-management.md) for detailed patterns.

### API Layer

All API calls go through a centralized HTTP client with:
- Automatic error handling
- Request timeout management
- Type-safe request/response handling
- Query key factory pattern for cache management

See [docs/api-layer.md](docs/api-layer.md) for more details.

## 🎨 Styling

This boilerplate uses:
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - Pre-built, customizable components
- **CSS Variables** - For theming and design tokens
- **Dark Mode** - Built-in support via next-themes

The theme can be customized in `src/styles/app.css`.

## 🧪 Creating a New Feature

Use the provided script to scaffold a new feature:

```bash
bun run create-feature my-feature
```

This will create:
- Feature directory structure
- Example components
- API hooks template
- Store template
- TypeScript types

See [docs/features.md](docs/features.md) for detailed guidelines on feature development.

## 📝 Code Quality

### Linting and Formatting

```bash
# Check for issues
bun run lint

# Fix auto-fixable issues
bun run lint:fix

# Format code
bun run format
```

### TypeScript

TypeScript is configured with strict mode enabled for maximum type safety:
- Strict null checks
- No implicit any
- No unused locals/parameters
- Strict property initialization

## 🚀 Deployment

### Building for Production

```bash
bun run build
```

This generates an optimized production build in the `.output` directory.

### Environment Variables

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

**Important:** Prefix client-side environment variables with `VITE_` to expose them to the browser.

## 📚 Documentation

- [Architecture Overview](docs/architecture.md)
- [Feature Development Guide](docs/features.md)
- [State Management Patterns](docs/state-management.md)
- [API Layer Guide](docs/api-layer.md)

## 🛠️ Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [TanStack Query](https://tanstack.com/query) + [Zustand](https://zustand-demo.pmnd.rs/)
- **Runtime**: [Bun](https://bun.sh)
- **Linting**: [Biome](https://biomejs.dev/)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Happy Coding! 🎉**
