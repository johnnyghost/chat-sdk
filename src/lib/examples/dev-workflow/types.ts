export interface GitHubPR {
  draft: boolean;
  html_url: string;
  number: number;
  title: string;
  user: { login: string };
}

export interface GitHubReview {
  state: string;
}

export interface GitHubRepo {
  full_name: string;
  open_issues_count: number;
}

export interface PRWithStatus {
  author: string;
  status: string;
  title: string;
  url: string;
}

export interface PRSummary {
  approved: number;
  draft: number;
  needsReview: number;
  open: number;
}
