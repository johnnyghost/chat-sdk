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

The development server will start at `http://localhost:3001`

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

## 🤖 Chat Bot (Slack + GitHub)

This project includes a cross-platform dev workflow bot built with [Chat SDK](https://chat-sdk.dev). The bot works on **Slack** and **GitHub** with a single codebase, demonstrating multi-adapter support.

### Prerequisites

- A [Slack workspace](https://slack.com) where you can install apps
- A running Redis instance (for state management)
- [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/) for local tunnel

### Slack App Setup

1. Go to [api.slack.com/apps](https://api.slack.com/apps) and click **Create New App** > **From an app manifest**
2. Select your workspace and paste the manifest below
3. Click **Create**

#### Get the Signing Secret

1. In your app settings, go to **Basic Information** > **App Credentials**
2. Copy the **Signing Secret** and add it to your `.env` as `SLACK_SIGNING_SECRET`

#### Get the Bot User OAuth Token

1. In your app settings, go to **OAuth & Permissions** in the left sidebar
2. Click **Install to Workspace** and approve the requested permissions
3. After installation, the **Bot User OAuth Token** (`xoxb-...`) will appear at the top of the page
4. Copy it and add it to your `.env` as `SLACK_BOT_TOKEN`

<details>
<summary>Slack App Manifest</summary>

```yaml
display_information:
  name: My Bot
  description: A bot built with Chat SDK

features:
  bot_user:
    display_name: My Bot
    always_online: true

oauth_config:
  scopes:
    bot:
      - app_mentions:read
      - channels:history
      - channels:read
      - chat:write
      - groups:history
      - groups:read
      - im:history
      - im:read
      - mpim:history
      - mpim:read
      - reactions:read
      - reactions:write
      - users:read

settings:
  event_subscriptions:
    request_url: https://YOUR_DOMAIN/api/webhooks/slack
    bot_events:
      - app_mention
      - message.channels
      - message.groups
      - message.im
      - message.mpim
  interactivity:
    is_enabled: true
    request_url: https://YOUR_DOMAIN/api/webhooks/slack
  org_deploy_enabled: false
  socket_mode_enabled: false
  token_rotation_enabled: false
```

</details>

### GitHub Setup

#### Get the `GITHUB_TOKEN`

1. Go to [github.com/settings/tokens?type=beta](https://github.com/settings/tokens?type=beta) (Fine-grained tokens, recommended) or [github.com/settings/tokens](https://github.com/settings/tokens) (Classic tokens)
2. Click **Generate new token**
3. **Fine-grained token**: give it a name, set an expiration, select the repository you want to test with, and grant these permissions:
   - **Issues**: Read and write
   - **Pull requests**: Read and write
   - **Metadata**: Read-only (auto-selected)
4. **Classic token**: check the `repo` scope
5. Click **Generate token** and copy the value (starts with `ghp_` for classic or `github_pat_` for fine-grained)
6. Add it to your `.env` as `GITHUB_TOKEN`

#### Get the `GITHUB_WEBHOOK_SECRET`

This is a secret string you create yourself. It's used to verify that incoming webhooks are actually from GitHub, not a third party.

Generate one by running:

```bash
openssl rand -hex 20
```

Copy the output and save it -- you'll use it in both your `.env` and the GitHub webhook settings.

#### Get the `GITHUB_BOT_USERNAME`

This is simply your GitHub username (e.g. `joaohenriques`). It's used to detect when someone `@mentions` the bot in a PR or issue comment.

You can find it at [github.com/settings/profile](https://github.com/settings/profile) or in the URL when you visit your profile page.

#### Create the GitHub Webhook

1. Pick a repo you want to test with (e.g. `your-username/chat-sdk`)
2. Go to that repo on GitHub
3. Click **Settings** (tab at the top -- you need to be the repo owner)
4. In the left sidebar, click **Webhooks**
5. Click **Add webhook**
6. Fill in:
   - **Payload URL**: `https://YOUR_DOMAIN/api/webhooks/github` (use your cloudflared tunnel URL)
   - **Content type**: select **application/json** (required -- the default `application/x-www-form-urlencoded` will not work)
   - **Secret**: paste the same value you generated for `GITHUB_WEBHOOK_SECRET`
7. Under "Which events would you like to trigger this webhook?", select **Let me select individual events**, then check:
   - **Issue comments**
   - **Pull request review comments**
8. Make sure **Active** is checked
9. Click **Add webhook**

After setup, mention `@your-bot-username` in any issue or PR comment on that repo and the bot will respond.

> **Note:** With a personal access token, the bot replies as your account. For production, consider using a [GitHub App](https://chat-sdk.dev/docs/adapters/github) instead for a dedicated bot identity, better rate limits, and security.

#### Get the `SLACK_NOTIFY_USER` (optional)

This enables cross-platform notifications: when someone mentions the bot on GitHub, it sends you a Slack DM.

To find your Slack user ID:

1. Open **Slack** and click on your **profile picture**
2. Click **Profile**
3. Click the **three dots** (**...**) menu
4. Click **Copy member ID**

It looks like `U07ABC123XY`. Add it to your `.env` as `SLACK_NOTIFY_USER`.

### Environment Variables

Add the following to your `.env` file:

```bash
SLACK_BOT_TOKEN=xoxb-your-bot-token
SLACK_SIGNING_SECRET=your-signing-secret
SLACK_NOTIFY_USER=U07ABC123XY
REDIS_URL=redis://localhost:6379

GITHUB_TOKEN=ghp_xxxxxxxxxxxx
GITHUB_WEBHOOK_SECRET=your-webhook-secret
GITHUB_BOT_USERNAME=your-bot-username
```

These are auto-detected by the Chat SDK adapters. `SLACK_NOTIFY_USER` is optional -- if omitted, the bot won't send Slack DMs for GitHub mentions.

### Running Locally

1. Start Redis:

```bash
docker run -d --name redis -p 6379:6379 redis
# or: brew services start redis
```

2. Start the dev server:

```bash
bun run dev
```

3. In a separate terminal, expose it with a tunnel:

```bash
cloudflared tunnel --url http://localhost:3001
```

> **Note:** Vite is configured to allow `*.trycloudflare.com` hosts via `server.allowedHosts` in `vite.config.ts`. If you use a different tunnel provider, add its domain there as well.

4. Copy the generated HTTPS URL (e.g. `https://something-random.trycloudflare.com`) and update your webhook URLs:
   - **Slack**: go to your app at [api.slack.com/apps](https://api.slack.com/apps) and set both **Event Subscriptions** and **Interactivity** Request URLs to `https://<tunnel-url>/api/webhooks/slack`
   - **GitHub**: go to your repo's **Settings > Webhooks**, edit the webhook you created, and set the Payload URL to `https://<tunnel-url>/api/webhooks/github`

5. Test on **Slack**: invite the bot to a channel (`/invite @My Bot`) and @mention it
6. Test on **GitHub**: open an issue or PR on the repo where you added the webhook and leave a comment mentioning `@your-bot-username`

### Key Files

| File | Purpose |
|------|---------|
| `src/lib/bot.ts` | Bot instance with Slack + GitHub adapters |
| `src/lib/examples/dev-workflow.tsx` | Cross-platform handlers (mentions, actions, reactions) |
| `src/routes/api/webhooks/$platform.ts` | Dynamic webhook route (`/api/webhooks/slack`, `/api/webhooks/github`) |

### What the Demo Shows

- **Unified mention handling** -- same `onNewMention` handler fires on both Slack and GitHub, with platform-aware responses (Block Kit cards on Slack, GFM Markdown on GitHub)
- **Cross-platform notifications** -- when mentioned on GitHub, the bot sends you a Slack DM with who mentioned you and what they said
- **Real GitHub PR data** -- select a repo from the dropdown and get live PR status with review states, fetched from the GitHub API
- **Interactive components** -- Slack gets a card with a repo selector dropdown, "PR Status" and "Platform Info" buttons, tables, and link buttons
- **Reactions** -- react with :rocket: on either platform and the bot responds
- **Thread subscriptions** -- subscribe to a GitHub issue thread or Slack thread, and the bot echoes follow-up messages with the platform name

## 🚀 Deployment

### Building for Production

```bash
bun run build
```

This generates an optimized production build in the `.output` directory.

### Environment Variables

Create a `.env` file based on `.env.sample`:

```bash
cp .env.sample .env
```

**Important:** Prefix client-side environment variables with `VITE_` to expose them to the browser.

## 📚 Documentation

- [Architecture Overview](docs/architecture.md)
- [Feature Development Guide](docs/features.md)
- [State Management Patterns](docs/state-management.md)
- [API Layer Guide](docs/api-layer.md)
- [Slack Bot Guide (Chat SDK)](https://chat-sdk.dev/docs/guides/slack-nextjs)

## 🛠️ Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [TanStack Query](https://tanstack.com/query) + [Zustand](https://zustand-demo.pmnd.rs/)
- **Chat/Bot**: [Chat SDK](https://chat-sdk.dev) + [Redis](https://redis.io)
- **Runtime**: [Bun](https://bun.sh)
- **Linting**: [Biome](https://biomejs.dev/)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Happy Coding! 🎉**
