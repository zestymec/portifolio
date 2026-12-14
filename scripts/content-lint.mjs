import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();
const htmlRoot = path.join(root, ".next", "server", "app");
const dataRoot = path.join(root, "src", "data");
const errors = [];
const placeholderPattern = /\b(?:TODO|TBD|lorem)\b/i;
const forbiddenBrandPattern = /\bBazaara\b/i;
const phonePattern = /(?:\+92|0092|0)3\d{2}[\s-]?\d{7}/i;
const bannedCopyPattern =
  /\b(?:scalable|robust|seamless|cutting-edge|passionate|ship)\b|let['’]s build together|how i help teams and businesses ship/i;

function walk(directory, predicate) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(entryPath, predicate);
    return predicate(entryPath) ? [entryPath] : [];
  });
}

function report(file, message) {
  errors.push(`${path.relative(root, file)}: ${message}`);
}

function checkContent(file, content, { checkHype = true } = {}) {
  if (placeholderPattern.test(content)) report(file, "placeholder text found");
  if (forbiddenBrandPattern.test(content)) report(file, "incorrect Bazaara spelling found");
  if (phonePattern.test(content)) report(file, "Pakistani phone number pattern found");
  if (checkHype && bannedCopyPattern.test(content)) {
    report(file, "banned promotional wording found");
  }
}

function propertyName(node) {
  if (!ts.isPropertyAssignment(node)) return "";
  const name = node.name;
  return ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : "";
}

for (const file of walk(dataRoot, (name) => name.endsWith(".ts"))) {
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true
  );
  function visit(node) {
    if (
      ts.isStringLiteralLike(node) &&
      !["id", "slug", "folder"].includes(propertyName(node.parent))
    ) {
      checkContent(file, node.text);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

const htmlFiles = walk(htmlRoot, (name) => name.endsWith(".html"));
if (htmlFiles.length === 0) {
  errors.push("No built HTML files found under .next/server/app");
}

const titles = new Map();
const descriptions = new Map();
const modifiedDates = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  checkContent(file, html);

  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt\s*=/.test(match[0])) report(file, "image missing alt attribute");
  }

  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  if (title) {
    const prior = titles.get(title);
    if (prior) report(file, `duplicate page title also used in ${path.relative(root, prior)}`);
    else titles.set(title, file);
  }

  for (const tag of html.matchAll(/<meta\b[^>]*>/gi)) {
    const name = tag[0].match(/\bname=["']description["']/i);
    const content = tag[0].match(/\bcontent=["']([^"']*)["']/i)?.[1]?.trim();
    if (!name || !content) continue;
    const prior = descriptions.get(content);
    if (prior) {
      report(file, `duplicate meta description also used in ${path.relative(root, prior)}`);
    } else {
      descriptions.set(content, file);
    }
  }

  for (const match of html.matchAll(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})"/g)) {
    modifiedDates.push(match[1]);
  }
}

if (htmlFiles.some((file) => fs.readFileSync(file, "utf8").includes("2026-12-04"))) {
  errors.push("Placeholder publication/update date 2026-12-04 found in built HTML");
}
if (modifiedDates.length > 1 && new Set(modifiedDates).size === 1) {
  errors.push("All structured-data modified dates are identical");
}

if (errors.length > 0) {
  console.error(`Content lint failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Content lint passed (${htmlFiles.length} built HTML files checked).`);
}
