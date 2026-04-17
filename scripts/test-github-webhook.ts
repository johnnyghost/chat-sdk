import { createHmac } from "node:crypto";

const WEBHOOK_SECRET = process.env.GITHUB_WEBHOOK_SECRET!;
const TARGET_URL =
  process.argv[2] || "http://localhost:3001/api/webhooks/github";

const issueNumber = Math.floor(Math.random() * 9000) + 1000;

const payload = {
  action: "created",
  issue: {
    number: issueNumber,
    title: "Test issue",
    html_url: `https://github.com/johnnyghost/chat-sdk/issues/${issueNumber}`,
    user: { login: "johnnyghost", id: 1117330 },
  },
  comment: {
    id: Date.now(),
    body: "Hey @johnnyghost can you check the PR status?",
    html_url:
      "https://github.com/johnnyghost/chat-sdk/issues/1#issuecomment-test",
    user: {
      login: "test-user",
      id: 99999999,
      avatar_url: "https://avatars.githubusercontent.com/u/99999999",
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  repository: {
    id: 123456,
    name: "chat-sdk",
    full_name: "johnnyghost/chat-sdk",
    html_url: "https://github.com/johnnyghost/chat-sdk",
    owner: { login: "johnnyghost", id: 1117330 },
  },
  sender: {
    login: "test-user",
    id: 99999999,
  },
  installation: { id: 12345678 },
};

const body = JSON.stringify(payload);
const signature = `sha256=${createHmac("sha256", WEBHOOK_SECRET).update(body).digest("hex")}`;

console.log(`Sending test webhook to ${TARGET_URL}...`);
console.log(`Simulating: "test-user" mentions @johnnyghost in an issue\n`);

const res = await fetch(TARGET_URL, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-GitHub-Event": "issue_comment",
    "X-GitHub-Delivery": crypto.randomUUID(),
    "X-Hub-Signature-256": signature,
  },
  body,
});

console.log(`Response: ${res.status} ${res.statusText}`);
const text = await res.text();
if (text) console.log(`Body: ${text}`);
