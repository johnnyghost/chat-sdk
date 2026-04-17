/** @jsxImportSource chat */
import {
  type ActionEvent,
  Chat,
  type Message,
  type Thread,
} from "chat";
import { createGitHubAdapter } from "@chat-adapter/github";
import { createSlackAdapter } from "@chat-adapter/slack";
import { createRedisState } from "@chat-adapter/state-redis";
import { InteractiveCard } from "./cards";

export function runInteractive() {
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
    await thread.post(InteractiveCard);
  });

  bot.onAction("hello", async (event: ActionEvent) => {
    await event?.thread?.post(`Hello, ${event.user.fullName}!`);
  });

  bot.onAction("info", async (event: ActionEvent) => {
    await event?.thread?.post(`You're on ${event.thread?.adapter.name}.`);
  });

  bot.onSubscribedMessage(async (thread: Thread, message: Message) => {
    await thread.post(`You said: ${message.text}`);
  });

  return bot;
}
