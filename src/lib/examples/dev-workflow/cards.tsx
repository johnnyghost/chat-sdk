/** @jsxImportSource chat */
import {
  Actions,
  Button,
  Card,
  CardLink,
  Divider,
  Field,
  Fields,
  LinkButton,
  type Message,
  Section,
  Select,
  SelectOption,
  Table,
  CardText as Text,
} from "chat";
import { fetchUserRepos } from "./github-api";
import type { PRSummary, PRWithStatus } from "./types";

let cachedRepos: string[] | null = null;

export async function buildSlackWelcomeCard() {
  if (!cachedRepos) {
    cachedRepos = await fetchUserRepos();
  }
  const repos = cachedRepos;

  return (
    <Card title="Dev Workflow Bot">
      <Text>
        I'm your dev workflow assistant. I work across **Slack** and **GitHub**.
      </Text>
      <Text>
        Mention me in a GitHub PR or issue and I'll notify you here. Pick a repo
        and check its PR status:
      </Text>
      <Divider />
      <Actions>
        <Select
          id="repo-select"
          label="Repository"
          placeholder="Choose a repo..."
        >
          {repos.map((repo) => (
            <SelectOption key={repo} label={repo} value={repo} />
          ))}
        </Select>
        <Button id="pr-status" style="primary">
          PR Status
        </Button>
        <Button id="platform-info">Platform Info</Button>
      </Actions>
    </Card>
  );
}

export function getCachedRepos(): string[] | null {
  return cachedRepos;
}

export function buildGitHubWelcome(message: Message): string {
  const author = message.author.fullName || message.author.userName;
  return [
    `### Dev Workflow Bot`,
    "",
    `Hey @${author}, I'm now watching this thread.`,
    "",
    "| Feature | Status |",
    "| --- | --- |",
    "| Thread tracking | Active |",
    "| Reactions | Supported |",
    "| Cross-platform | Slack + GitHub |",
    "",
    "> Reply here and I'll echo your messages. React with :rocket: to get a shoutout!",
  ].join("\n");
}

export function buildEmptyPRCard(repo: string, repoUrl: string) {
  return (
    <Card title="PR Status Summary">
      <Section>
        <Text>Repository</Text>
        <CardLink url={repoUrl} label={repo} />
      </Section>
      <Divider />
      <Text>No open pull requests.</Text>
    </Card>
  );
}

export function buildPRStatusCard(
  repo: string,
  repoUrl: string,
  prs: PRWithStatus[],
  summary: PRSummary,
) {
  return (
    <Card title="PR Status Summary">
      <Section>
        <Text>Repository</Text>
        <CardLink url={repoUrl} label={repo} />
      </Section>
      <Fields>
        <Field label="Open" value={String(summary.open)} />
        <Field label="Needs Review" value={String(summary.needsReview)} />
        <Field label="Approved" value={String(summary.approved)} />
        <Field label="Draft" value={String(summary.draft)} />
      </Fields>
      <Divider />
      <Table
        headers={["PR", "Author", "Status"]}
        rows={prs.map((pr) => [pr.title, pr.author, pr.status])}
      />
      <Divider />
      <Actions>
        <LinkButton url={`${repoUrl}/pulls`} label="View All PRs" />
      </Actions>
    </Card>
  );
}

export function buildPlatformInfoCard(
  platform: string,
  userName: string,
  threadId: string,
) {
  return (
    <Card title="Platform Info">
      <Fields>
        <Field label="Platform" value={platform} />
        <Field label="User" value={userName} />
        <Field label="Thread ID" value={threadId} />
      </Fields>
      <Divider />
      <Text>
        This bot runs on **Slack** and **GitHub** with a single codebase using
        Chat SDK.
      </Text>
    </Card>
  );
}
