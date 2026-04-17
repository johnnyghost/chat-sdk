/** @jsxImportSource chat */
import {
  type ActionEvent,
  Chat,
  type Message,
  type ReactionEvent,
  type Thread,
  emoji,
} from "chat";
import { createGitHubAdapter } from "@chat-adapter/github";
import { createSlackAdapter } from "@chat-adapter/slack";
import { createRedisState } from "@chat-adapter/state-redis";
import {
  buildEmptyPRCard,
  buildGitHubWelcome,
  buildPRStatusCard,
  buildPlatformInfoCard,
  buildSlackWelcomeCard,
  getCachedRepos,
} from "./cards";
import { fetchRepoPRs } from "./github-api";
import { notifySlackDM } from "./notifications";

const GITHUB_PLATFORM = "github";
const selectedRepos = new Map<string, string>();

function isGitHub(thread: Thread): boolean {
  return thread.adapter.name === GITHUB_PLATFORM;
}

export function runDevWorkflow() {
  const bot = new Chat({
    userName: "mybot",
    logger: "info",
    adapters: {
      slack: createSlackAdapter(),
      github: createGitHubAdapter(),
    },
    state: createRedisState(),
  });

  bot.onNewMention(async (thread: Thread, message: Message) => {
    await thread.subscribe();

    if (isGitHub(thread)) {
      const replyPromise = thread
        .post({ markdown: buildGitHubWelcome(message) })
        .then((sent) => sent.addReaction(emoji.eyes))
        .catch((err) =>
          console.error("[dev-workflow] GitHub reply failed:", err.message),
        );
      const dmPromise = notifySlackDM(bot, thread, message);
      await Promise.all([replyPromise, dmPromise]);
    } else {
      await thread.post(await buildSlackWelcomeCard());
    }
  });

  bot.onAction("repo-select", async (event: ActionEvent) => {
    if (event.value) {
      selectedRepos.set(event.threadId, event.value);
    }
  });

  bot.onAction("pr-status", async (event: ActionEvent) => {
    const repo = selectedRepos.get(event.threadId) || getCachedRepos()?.[0];
    if (!repo) {
      await event.thread?.post("Please select a repository first.");
      return;
    }

    const { prs, summary } = await fetchRepoPRs(repo);
    const repoUrl = `https://github.com/${repo}`;

    if (prs.length === 0) {
      await event.thread?.post(buildEmptyPRCard(repo, repoUrl));
      return;
    }

    await event.thread?.post(buildPRStatusCard(repo, repoUrl, prs, summary));
  });

  bot.onAction("platform-info", async (event: ActionEvent) => {
    const platform = event.thread?.adapter.name ?? "unknown";
    await event.thread?.post(
      buildPlatformInfoCard(platform, event.user.fullName, event.threadId),
    );
  });

  bot.onReaction([emoji.rocket], async (event: ReactionEvent) => {
    if (!event.added) return;
    await event.thread.post(
      `${emoji.rocket} ${event.user.fullName} launched a rocket!`,
    );
  });

  bot.onSubscribedMessage(async (thread: Thread, message: Message) => {
    const platform = thread.adapter.name;

    if (isGitHub(thread)) {
      await thread.post({
        markdown: `**[${platform}]** You said:\n> ${message.text}`,
      });
    } else {
      await thread.post(`*[${platform}]* You said: ${message.text}`);
    }
  });

  return bot;
}
