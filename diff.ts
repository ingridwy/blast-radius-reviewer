const fail: (message: string) => never = (message) => {
  console.error(message);
  process.exit(1);
};

const parsePrUrl = (input: string | undefined) => {
  if (!input) fail("Usage: npx tsx main.ts <GitHub PR URL>");
  if (!URL.canParse(input)) fail(`Invalid URL: ${input}`);

  const { hostname, pathname } = new URL(input);
  const [owner, repo, type, pr] = pathname.split("/").filter(Boolean);

  if (hostname !== "github.com" || type !== "pull" || !/^\d+$/.test(pr ?? "")) {
    fail(`Not a GitHub PR URL: ${input}`);
  }
  return { owner, repo, pr };
}

export const fetchDiff = async (prUrl: string | undefined): Promise<string> => {
  const { owner, repo, pr } = parsePrUrl(prUrl);

  const res = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/pulls/${pr}`,
    { headers: { Accept: "application/vnd.github.diff" } },
  );
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return await res.text();
};

export {};