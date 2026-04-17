import { createFileRoute } from '@tanstack/react-router';
import { MainLayout } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const Route = createFileRoute('/')({ component: Home });

function Home() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Hero Section */}
        <section className="space-y-4 text-center py-16 px-4">
          <div className="inline-flex items-center rounded-lg bg-muted px-3 py-1 text-sm font-medium mb-4">
            🚀 Production-ready boilerplate
          </div>
          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Welcome to Medusa
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A bulletproof React boilerplate with TanStack Start, TypeScript, shadcn/ui, and Bun
          </p>
          <div className="flex gap-4 justify-center pt-6">
            <Button size="lg" className="shadow-lg">
              Get Started
            </Button>
            <Button size="lg" variant="outline">
              Documentation
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl">📦</span>
              </div>
              <CardTitle>Feature-Based Architecture</CardTitle>
              <CardDescription>Inspired by bulletproof-react</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Organize your code by features, not by technical roles. Each feature is
                self-contained with its own components, hooks, API calls, and state management.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <CardTitle>TanStack Start</CardTitle>
              <CardDescription>Fullstack React framework</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Built on TanStack Start for file-based routing, server functions, and seamless
                client-server integration.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <CardTitle>Type Safety</CardTitle>
              <CardDescription>TypeScript strict mode</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Full TypeScript support with strict mode enabled for maximum type safety and better
                developer experience.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <CardTitle>shadcn/ui</CardTitle>
              <CardDescription>Beautiful UI components</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Pre-configured with shadcn/ui components, dark mode support, and Tailwind CSS for
                rapid UI development.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl">🗄️</span>
              </div>
              <CardTitle>State Management</CardTitle>
              <CardDescription>TanStack Query + Zustand</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Powerful state management with TanStack Query for server state and Zustand for
                client state with clear patterns.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <CardTitle>Developer Experience</CardTitle>
              <CardDescription>Modern tooling setup</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Biome for linting and formatting, Bun for fast package management and runtime, with
                comprehensive documentation.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Quick Start Section */}
        <section className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tight text-center">Quick Start</h2>
          <Card>
            <CardHeader>
              <CardTitle>Getting Started</CardTitle>
              <CardDescription>
                Follow these steps to start building your application
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-2">
                <p className="text-sm font-medium">1. Install dependencies</p>
                <code className="block bg-muted p-3 rounded text-sm">bun install</code>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">2. Start the development server</p>
                <code className="block bg-muted p-3 rounded text-sm">bun run dev</code>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">3. Create your first feature</p>
                <code className="block bg-muted p-3 rounded text-sm">
                  bun run create-feature my-feature
                </code>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </MainLayout>
  );
}
