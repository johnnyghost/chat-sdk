import { Chat, type Thread } from "chat";
import { createGitHubAdapter } from "@chat-adapter/github";
import { createSlackAdapter } from "@chat-adapter/slack";
import { createRedisState } from "@chat-adapter/state-redis";

export function runSimple() {
  const bot = new Chat({
    userName: "mybot",
    logger: "info",
    adapters: {
      slack: createSlackAdapter(),
      github: createGitHubAdapter(),
    },
    state: createRedisState(),
  });

  bot.onNewMention(async (thread: Thread) => {
    await thread.subscribe();
    await thread.post("Hello! I'm listening to this thread now.");
  });

  return bot;
}
