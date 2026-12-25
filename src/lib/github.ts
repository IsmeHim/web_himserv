export const GITHUB_REPO = "IsmeHim/HimServ";
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases/latest`;

export interface ReleaseAsset {
  name: string;
  size: number;
  downloadCount: number;
  downloadUrl: string;
}

export interface ReleaseInfo {
  tagName: string;
  name: string;
  body: string;
  publishedAt: string;
  htmlUrl: string;
  assets: ReleaseAsset[];
  primaryAsset: ReleaseAsset | null;
  updaterAsset: ReleaseAsset | null;
  totalDownloads: number;
  isFallback: boolean;
}

interface GitHubApiAsset {
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
}

interface GitHubApiRelease {
  tag_name: string;
  name?: string;
  body?: string;
  published_at: string;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
  assets?: GitHubApiAsset[];
}

const FALLBACK_RELEASE: ReleaseInfo = {
  tagName: "v1.0.0",
  name: "HimServ v1.0.0 — Portable Windows x64",
  body: "Initial portable release with Apache, PHP 8, MySQL, phpMyAdmin, and Mailpit built with Rust & Tauri v2.",
  publishedAt: "2026-12-08T00:00:00Z",
  htmlUrl: GITHUB_RELEASES_URL,
  assets: [
    {
      name: "HimServ-v1.0.0-Portable-Win64.zip",
      size: 470810624,
      downloadCount: 0,
      downloadUrl: `${GITHUB_REPO_URL}/releases/download/v1.0.0/HimServ-v1.0.0-Portable-Win64.zip`,
    },
  ],
  primaryAsset: {
    name: "HimServ-v1.0.0-Portable-Win64.zip",
    size: 470810624,
    downloadCount: 0,
    downloadUrl: `${GITHUB_REPO_URL}/releases/download/v1.0.0/HimServ-v1.0.0-Portable-Win64.zip`,
  },
  updaterAsset: null,
  totalDownloads: 0,
  isFallback: true,
};

function mapRelease(raw: GitHubApiRelease): ReleaseInfo {
  const assets: ReleaseAsset[] = (raw.assets ?? []).map((a) => ({
    name: a.name,
    size: a.size,
    downloadCount: a.download_count,
    downloadUrl: a.browser_download_url,
  }));

  const primaryAsset =
    assets.find((a) => a.name.toLowerCase().endsWith(".zip")) ??
    assets.find((a) => a.name.toLowerCase().endsWith(".exe")) ??
    assets[0] ??
    null;

  const updaterAsset =
    assets.find((a) => {
      const lower = a.name.toLowerCase();
      return lower.endsWith(".exe") && !lower.includes("setup");
    }) ?? null;

  const totalDownloads = assets.reduce((sum, a) => sum + a.downloadCount, 0);

  return {
    tagName: raw.tag_name,
    name: raw.name || `HimServ ${raw.tag_name}`,
    body: raw.body || "",
    publishedAt: raw.published_at,
    htmlUrl: raw.html_url,
    assets,
    primaryAsset,
    updaterAsset,
    totalDownloads,
    isFallback: false,
  };
}

export async function getAllReleases(): Promise<ReleaseInfo[]> {
  try {
    const fetchOptions: RequestInit & { next?: { revalidate: number } } = {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "HimServ-Website",
      },
      next: { revalidate: 60 },
    };

    const res = await fetch(
      `https://api.github.com/repos/${GITHUB_REPO}/releases?per_page=10`,
      fetchOptions
    );

    if (!res.ok) {
      return [FALLBACK_RELEASE];
    }

    const data = (await res.json()) as GitHubApiRelease[];
    const published = data.filter((r) => !r.draft);
    if (published.length === 0) {
      return [FALLBACK_RELEASE];
    }

    return published.map(mapRelease);
  } catch {
    return [FALLBACK_RELEASE];
  }
}

export async function getLatestRelease(): Promise<ReleaseInfo> {
  const releases = await getAllReleases();
  return releases[0] ?? FALLBACK_RELEASE;
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "Portable ZIP";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${(bytes / 1024).toFixed(0)} KB`;
}
