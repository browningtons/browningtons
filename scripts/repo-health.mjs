#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const workspaceRoot = path.resolve(repoRoot, "..");
const outputPath = path.join(repoRoot, "repo-health.md");
const includeMissionControl = process.argv.includes("--include-mission-control");

const skipDirectories = new Set([
  ".claude",
  ".git",
  "_archive",
  "node_modules",
  "team-priorities-archive",
]);

const repoTiers = new Map([
  ["appkit", "Invest"],
  ["base-layer", "Invest"],
  ["claude-skills", "Invest"],
  ["golden-data-astro", "Invest"],
  ["browningtons", "Operate"],
  ["debt-snowball-dolphin", "Maintain"],
  ["deseret-xeriscaping", "Maintain"],
  ["economic-dashboard", "Maintain"],
  ["finance-dashboard", "Maintain"],
  ["grandpa-time", "Maintain"],
  ["high-school-planner", "Maintain"],
  ["kids-learning", "Maintain"],
  ["life-pathing", "Maintain"],
  ["our-family-lizard", "Maintain"],
  ["panglao", "Maintain"],
  ["youth-aptitude-survey", "Maintain"],
  ["mission-control", "Paused"],
]);

function runGit(directory, args) {
  try {
    return execFileSync("git", args, {
      cwd: directory,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}

function readJson(filePath) {
  if (!existsSync(filePath)) return null;

  try {
    return JSON.parse(readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}

function hasAnyFile(directory, names) {
  return names.some((name) => existsSync(path.join(directory, name)));
}

function countFiles(directory, names) {
  for (const name of names) {
    const fullPath = path.join(directory, name);
    if (!existsSync(fullPath)) continue;

    return readdirSync(fullPath).filter((entry) => {
      const entryPath = path.join(fullPath, entry);
      return statSync(entryPath).isFile();
    }).length;
  }

  return 0;
}

function getPackageScripts(directory) {
  const packageJson = readJson(path.join(directory, "package.json"));
  if (!packageJson?.scripts) return [];

  return ["build", "test", "lint", "typecheck", "check"].filter(
    (script) => packageJson.scripts[script],
  );
}

function parseBranchLine(line) {
  const branch = line.replace(/^##\s+/, "");
  const cleanBranch = branch.split("...")[0].replace(/\s+\[.*\]$/, "");
  const ahead = Number(branch.match(/ahead (\d+)/)?.[1] ?? 0);
  const behind = Number(branch.match(/behind (\d+)/)?.[1] ?? 0);

  return { branch: cleanBranch, ahead, behind };
}

function getRepoHealth(directory) {
  const name = path.basename(directory);
  const status = runGit(directory, ["status", "--porcelain=v1", "-b"]);
  const [branchLine = "", ...dirtyLines] = status.split("\n").filter(Boolean);
  const branchState = parseBranchLine(branchLine);
  const remote = runGit(directory, ["remote", "get-url", "origin"]);
  const defaultBranch =
    runGit(directory, ["symbolic-ref", "refs/remotes/origin/HEAD"])
      .replace("refs/remotes/origin/", "") || "main";
  const lastCommit = runGit(directory, ["log", "-1", "--format=%cs %h %s"]);
  const workflows = countFiles(directory, [".github/workflows"]);
  const scripts = getPackageScripts(directory);

  return {
    name,
    tier: repoTiers.get(name) ?? "Review",
    branch: branchState.branch,
    ahead: branchState.ahead,
    behind: branchState.behind,
    dirtyFiles: dirtyLines.length,
    defaultBranch,
    hasReadme: hasAnyFile(directory, ["README.md", "readme.md"]),
    hasLicense: hasAnyFile(directory, ["LICENSE", "LICENSE.md", "license.md"]),
    lastCommit,
    remote,
    scripts,
    workflows,
  };
}

function getRepositories() {
  return readdirSync(workspaceRoot)
    .filter((name) => !skipDirectories.has(name))
    .filter((name) => includeMissionControl || name !== "mission-control")
    .map((name) => path.join(workspaceRoot, name))
    .filter((directory) => {
      try {
        return statSync(directory).isDirectory() && existsSync(path.join(directory, ".git"));
      } catch {
        return false;
      }
    })
    .sort((left, right) => path.basename(left).localeCompare(path.basename(right)));
}

function getAttentionItems(repos) {
  return repos.flatMap((repo) => {
    const items = [];

    if (repo.behind > 0) {
      items.push(`${repo.name}: pull ${repo.behind} remote commit${repo.behind === 1 ? "" : "s"}.`);
    }

    if (repo.ahead > 0) {
      items.push(`${repo.name}: push ${repo.ahead} local commit${repo.ahead === 1 ? "" : "s"}.`);
    }

    if (repo.dirtyFiles > 0) {
      items.push(`${repo.name}: review ${repo.dirtyFiles} dirty or untracked file${repo.dirtyFiles === 1 ? "" : "s"}.`);
    }

    if (repo.workflows === 0 && repo.scripts.length > 0) {
      items.push(`${repo.name}: add CI for existing npm scripts.`);
    }

    if (!repo.hasReadme) {
      items.push(`${repo.name}: add a README.`);
    }

    return items;
  });
}

function formatTable(repos) {
  const rows = repos.map((repo) => [
    repo.name,
    repo.tier,
    repo.branch,
    repo.behind ? `behind ${repo.behind}` : repo.ahead ? `ahead ${repo.ahead}` : "synced",
    repo.dirtyFiles ? `${repo.dirtyFiles}` : "clean",
    repo.workflows ? `${repo.workflows}` : "none",
    repo.scripts.length ? repo.scripts.join(", ") : "-",
    repo.hasReadme ? "yes" : "no",
    repo.hasLicense ? "yes" : "no",
    repo.lastCommit || "-",
  ]);

  return [
    "| Repo | Tier | Branch | Remote state | Local state | CI workflows | npm scripts | README | License | Last commit |",
    "|---|---|---|---|---|---|---|---|---|---|",
    ...rows.map((row) => `| ${row.map(escapeTableCell).join(" | ")} |`),
  ].join("\n");
}

function escapeTableCell(value) {
  return String(value).replaceAll("|", "\\|");
}

function renderDashboard(repos) {
  const generatedAt = new Date().toISOString();
  const attentionItems = getAttentionItems(repos);
  const hiddenNote = includeMissionControl
    ? "This run includes `mission-control`."
    : "`mission-control` is intentionally excluded from the default scan. Run `node scripts/repo-health.mjs --include-mission-control` when it is time to bring it back.";

  return `# Repo Health

Generated: ${generatedAt}

${hiddenNote}

## Attention Queue

${attentionItems.length ? attentionItems.map((item) => `- ${item}`).join("\n") : "- No immediate local repo hygiene items found."}

## Repo Dashboard

${formatTable(repos)}

## How To Refresh

\`\`\`sh
node scripts/repo-health.mjs
node scripts/repo-health.mjs --include-mission-control
\`\`\`
`;
}

const repositories = getRepositories().map(getRepoHealth);
writeFileSync(outputPath, renderDashboard(repositories));
console.log(`Wrote ${path.relative(repoRoot, outputPath)} for ${repositories.length} repos.`);
