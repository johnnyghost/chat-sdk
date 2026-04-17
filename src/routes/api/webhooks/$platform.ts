import { createFileRoute } from "@tanstack/react-router";
import { bot } from "@/lib/bot";

type Platform = keyof typeof bot.webhooks;

export const Route = createFileRoute("/api/webhooks/$platform")({
  server: {
    handlers: {
      POST: async ({ request, params }) => {
        const { platform } = params;

        const handler = bot.webhooks[platform as Platform];
        if (!handler) {
          return new Response(`Unknown platform: ${platform}`, { status: 404 });
        }

        return handler(request);
      },
    },
  },
});
