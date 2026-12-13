import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

function resolveNotesRoot() {
  const raw =
    process.env.DEVPRIMER_NOTES_ROOT?.trim() ||
    process.env.MYCONSPECT_NOTES_ROOT?.trim();
  if (raw) {
    return path.resolve(appRoot, raw);
  }
  return path.join(appRoot, "resources");
}

function hasLocaleMarkdown(notesRoot, locale) {
  const dir = path.join(notesRoot, locale);
  if (!fs.existsSync(dir)) {
    return false;
  }
  return fs.readdirSync(dir).some((name) => name.endsWith(".md"));
}

function notesReady(notesRoot) {
  return hasLocaleMarkdown(notesRoot, "en");
}

function materializeResourcesFromGit(targetRoot) {
  const url = process.env.RESOURCES_GIT_URL?.trim();
  if (!url) {
    return false;
  }

  const ref = process.env.RESOURCES_GIT_REF?.trim() || "main";
  const token = process.env.RESOURCES_GIT_TOKEN?.trim();
  let cloneUrl = url;
  if (token && cloneUrl.startsWith("https://")) {
    cloneUrl = cloneUrl.replace(
      "https://",
      `https://x-access-token:${token}@`,
    );
  }

  const scratch = path.join(appRoot, ".resources-clone");
  fs.rmSync(scratch, { recursive: true, force: true });
  fs.mkdirSync(scratch, { recursive: true });

  console.log(`ensure-resources: shallow clone ${url}@${ref}`);
  execFileSync(
    "git",
    ["clone", "--depth", "1", "--branch", ref, cloneUrl, scratch],
  { stdio: "inherit" },
  );

  fs.rmSync(targetRoot, { recursive: true, force: true });
  fs.mkdirSync(targetRoot, { recursive: true });

  const enSrc = path.join(scratch, "en");
  const ruSrc = path.join(scratch, "ru");
  const enInResources = path.join(scratch, "resources", "en");
  const ruInResources = path.join(scratch, "resources", "ru");

  if (fs.existsSync(enSrc)) {
    fs.cpSync(enSrc, path.join(targetRoot, "en"), { recursive: true });
    if (fs.existsSync(ruSrc)) {
      fs.cpSync(ruSrc, path.join(targetRoot, "ru"), { recursive: true });
    }
  } else if (fs.existsSync(enInResources)) {
    fs.cpSync(enInResources, path.join(targetRoot, "en"), { recursive: true });
    if (fs.existsSync(ruInResources)) {
      fs.cpSync(ruInResources, path.join(targetRoot, "ru"), { recursive: true });
    }
  } else {
    throw new Error(
      `ensure-resources: clone missing en/ at repo root or resources/en (${scratch})`,
    );
  }

  const catalogSrc = path.join(scratch, "catalog");
  if (fs.existsSync(catalogSrc)) {
    fs.cpSync(catalogSrc, path.join(targetRoot, "catalog"), { recursive: true });
  }

  fs.rmSync(scratch, { recursive: true, force: true });
  return true;
}

let notesRoot = resolveNotesRoot();

if (!notesReady(notesRoot)) {
  const bundled = path.join(appRoot, "resources");
  if (materializeResourcesFromGit(bundled)) {
    notesRoot = bundled;
  }
}

if (!notesReady(notesRoot)) {
  console.error(
    `ensure-resources: missing study notes (expected ${path.join(notesRoot, "en", "*.md")})`,
  );
  console.error(
    "Set RESOURCES_GIT_URL (+ RESOURCES_GIT_TOKEN for private repos) on Vercel, or checkout dp-content in CI.",
  );
  process.exit(1);
}

console.log(`ensure-resources: ok (${notesRoot})`);