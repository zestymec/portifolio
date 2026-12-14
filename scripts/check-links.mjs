const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3000");

function decodeHtml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, "") || "/";
}

const sitemapResponse = await fetch(new URL("/sitemap.xml", origin));
if (!sitemapResponse.ok) {
  throw new Error(`Sitemap returned HTTP ${sitemapResponse.status}`);
}

const sitemap = await sitemapResponse.text();
const pagePaths = [
  ...sitemap.matchAll(/<loc>(.*?)<\/loc>/g),
].map((match) => normalizePath(new URL(match[1], origin).pathname));

if (pagePaths.length === 0) {
  throw new Error("Sitemap contains no page URLs");
}

const pageHtml = new Map();
const errors = [];

await Promise.all(
  pagePaths.map(async (pathname) => {
    const response = await fetch(new URL(pathname, origin));
    if (!response.ok) {
      errors.push(`${pathname} returned HTTP ${response.status}`);
      return;
    }
    pageHtml.set(pathname, await response.text());
  })
);

const internalTargets = new Map();
for (const [sourcePath, html] of pageHtml) {
  for (const match of html.matchAll(/<a\b[^>]*\bhref=(["'])(.*?)\1/gi)) {
    const href = decodeHtml(match[2]);
    if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) continue;

    let target;
    try {
      target = new URL(href, new URL(sourcePath, origin));
    } catch {
      errors.push(`${sourcePath} contains an invalid link: ${href}`);
      continue;
    }
    if (target.origin !== origin.origin) continue;

    const targetPath = normalizePath(target.pathname);
    const fragments = internalTargets.get(targetPath) ?? new Set();
    if (target.hash) fragments.add(decodeURIComponent(target.hash.slice(1)));
    internalTargets.set(targetPath, fragments);
  }
}

await Promise.all(
  [...internalTargets].map(async ([pathname, fragments]) => {
    let html = pageHtml.get(pathname);
    if (!html) {
      const response = await fetch(new URL(pathname, origin));
      if (!response.ok) {
        errors.push(`${pathname} returned HTTP ${response.status}`);
        return;
      }
      html = await response.text();
    }

    for (const fragment of fragments) {
      const escaped = fragment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (!new RegExp(`\\bid=["']${escaped}["']`).test(html)) {
        errors.push(`${pathname} is missing the #${fragment} target`);
      }
    }
  })
);

if (errors.length > 0) {
  console.error(`Link check failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(
    `Link check passed (${pagePaths.length} sitemap routes and ${internalTargets.size} internal destinations checked).`
  );
}
