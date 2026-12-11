type GitHubEvent = {
  type?: string;
  public?: boolean;
  repo?: { name?: string };
  created_at?: string;
  payload?: {
    action?: string;
    head?: string;
    ref?: string;
    number?: number;
    pull_request?: { number?: number; merged?: boolean };
    release?: { tag_name?: string };
  };
};

type GitHubActivity = {
  repository: string;
  action: string;
  date: string;
  href: string;
};

const fallbackActivity: GitHubActivity[] = [
  { repository: 'Hellkryptonium/horizon-ai-runtime', action: 'Pushed to main', date: '2026-12-11T05:14:37Z', href: 'https://github.com/Hellkryptonium/horizon-ai-runtime/commit/ce9233921f53cb20492b46c88f2d8929762b4e7a' },
  { repository: 'Hellkryptonium/glycotwin', action: 'Pushed to main', date: '2026-12-11T04:51:40Z', href: 'https://github.com/Hellkryptonium/glycotwin/commit/b86f274df54f6a9c31e2505353216cfe604b47f5' },
  { repository: 'Hellkryptonium/Hellkryptonium', action: 'Pushed to main', date: '2026-12-08T10:17:18Z', href: 'https://github.com/Hellkryptonium/Hellkryptonium/commit/e6833f82c3f8fd90a789fcd09fefcb64a5a58df0' },
  { repository: 'Hellkryptonium/LeetCode-DSA', action: 'Pushed to main', date: '2026-12-02T17:43:28Z', href: 'https://github.com/Hellkryptonium/LeetCode-DSA/commit/db81699cfb7d4f627a7af51015fb8b476e85bdd5' },
];

function formatEvent(event: GitHubEvent): GitHubActivity | undefined {
  const repository = event?.repo?.name;
  const date = event?.created_at;
  const payload = event?.payload;
  if (!event?.public || !repository || !/^[\w.-]+\/[\w.-]+$/.test(repository) || !date || !Number.isFinite(Date.parse(date)) || !payload) return;

  const base = `https://github.com/${repository}`;
  if (event.type === 'PushEvent' && payload.head && /^[0-9a-f]{40}$/i.test(payload.head)) {
    const branch = payload.ref?.startsWith('refs/heads/') ? payload.ref.slice('refs/heads/'.length) : undefined;
    return { repository, date, action: branch ? `Pushed to ${branch}` : 'Pushed commits', href: `${base}/commit/${payload.head}` };
  }

  if (event.type === 'PullRequestEvent') {
    const number = payload.number ?? payload.pull_request?.number;
    const merged = payload.action === 'merged' || (payload.action === 'closed' && payload.pull_request?.merged);
    const action = merged ? 'Merged' : payload.action === 'opened' ? 'Opened' : undefined;
    if (action && number && Number.isSafeInteger(number) && number > 0) {
      return { repository, date, action: `${action} pull request #${number}`, href: `${base}/pull/${number}` };
    }
  }

  if (event.type === 'ReleaseEvent' && payload.action === 'published' && payload.release?.tag_name) {
    const tag = payload.release.tag_name;
    return { repository, date, action: `Published ${tag}`, href: `${base}/releases/tag/${encodeURIComponent(tag)}` };
  }
}

export async function getGitHubActivity(): Promise<GitHubActivity[]> {
  try {
    const response = await fetch('https://api.github.com/users/Hellkryptonium/events/public?per_page=30', {
      next: { revalidate: 900 },
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'mohd-harish-portfolio' },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return fallbackActivity;

    const events: GitHubEvent[] = await response.json();
    if (!Array.isArray(events)) return fallbackActivity;

    const recent = events.map(formatEvent).filter(event => event !== undefined)
      .sort((first, second) => Date.parse(second.date) - Date.parse(first.date));
    const unique = new Map<string, GitHubActivity>();
    for (const event of recent) {
      if (!unique.has(event.repository)) unique.set(event.repository, event);
      if (unique.size === 4) break;
    }
    return unique.size ? [...unique.values()] : fallbackActivity;
  } catch {
    return fallbackActivity;
  }
}
