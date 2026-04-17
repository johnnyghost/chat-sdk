import type { Chat, Message, Thread } from "chat";
import { emoji } from "chat";

export async function notifySlackDM(
  bot: Chat,
  _thread: Thread,
  message: Message,
) {
  const slackUserId = process.env.SLACK_NOTIFY_USER;
  if (!slackUserId) return;

  try {
    const slackAdapter = bot.getAdapter("slack");
    const dmThreadId = await slackAdapter.openDM?.(slackUserId);
    if (!dmThreadId) return;

    const author = message.author.fullName || message.author.userName;
    const commentUrl = (message.raw as { comment?: { html_url?: string } })
      ?.comment?.html_url;
    const link = commentUrl ? `\n\n[View on GitHub →](${commentUrl})` : "";

    await slackAdapter.postMessage(dmThreadId, {
      markdown: [
        `${emoji.eyes} **New GitHub Mention**`,
        "",
        `**${author}** mentioned you:`,
        "",
        `> ${message.text}`,
        link,
      ].join("\n"),
    });
  } catch (err) {
    console.error("[notifySlackDM] Failed to send Slack DM:", err);
  }
}
