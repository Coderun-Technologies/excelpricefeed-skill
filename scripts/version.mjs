// Keeps the skill's version in step in its two places:
//   plugins/excel-price-feed/.claude-plugin/plugin.json          "version"          the source of truth (Claude Code updates on change)
//   plugins/excel-price-feed/skills/excel-price-feed/SKILL.md    metadata.version   the copy that travels inside the uploaded ZIP
//
// The plugin lives in plugins/excel-price-feed so that folder can be submitted to the Claude directory on its own:
// the directory rejects scripts, workflows and CLAUDE.md, which stay outside it.
//
// Usage (from the repo root, no npm packages needed):
//   node scripts/version.mjs                    print the version
//   node scripts/version.mjs bump <patch|minor|major>
//                                              bump it in both files and print the new version
//   node scripts/version.mjs set <x.y.z>        set it in both files
//   node scripts/version.mjs check [baseRef]    fail if the two files disagree; with baseRef (e.g. origin/master),
//                                              also fail if the plugin's skills/ changed since baseRef and the version did not go up
//
// Rules (issue #26): the regenerate workflow in excelpricefeed-web bumps the patch when it refreshes references/.
// A person bumps the minor when changing SKILL.md, templates.md or adding a data source. The major only changes
// when someone sets it on purpose; 1.0.0 is the public release.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PLUGIN_DIR = 'plugins/excel-price-feed';
const PLUGIN = `${PLUGIN_DIR}/.claude-plugin/plugin.json`;
const SKILLS = `${PLUGIN_DIR}/skills/`;
const SKILL = `${SKILLS}excel-price-feed/SKILL.md`;
const SEMVER = /^(\d+)\.(\d+)\.(\d+)$/;

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

function pluginVersion(text = read(PLUGIN)) {
  return JSON.parse(text).version;
}

// SKILL.md frontmatter must hold `metadata:` with an indented `version: "x.y.z"` line under it.
const SKILL_VERSION = /^(---\r?\n[\s\S]*?^metadata:[ \t]*\r?\n(?:[ \t]+.*\r?\n)*?[ \t]+version:[ \t]*)"?([^"\r\n]*)"?/m;

function skillVersion(text = read(SKILL)) {
  const m = text.match(SKILL_VERSION);
  return m ? m[2] : undefined;
}

function parse(v) {
  const m = SEMVER.exec(v ?? '');
  if (!m) throw new Error(`Not a version (x.y.z): ${JSON.stringify(v)}`);
  return m.slice(1).map(Number);
}

function compare(a, b) {
  const [pa, pb] = [parse(a), parse(b)];
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] - pb[i];
  return 0;
}

function write(version) {
  parse(version);
  const plugin = read(PLUGIN);
  const newPlugin = plugin.replace(/("version"\s*:\s*)"[^"]*"/, `$1"${version}"`);
  if (pluginVersion(newPlugin) !== version) throw new Error(`Could not set version in ${PLUGIN}`);
  fs.writeFileSync(path.join(root, PLUGIN), newPlugin);

  const skill = read(SKILL);
  if (skillVersion(skill) === undefined) throw new Error(`${SKILL} has no metadata.version in its frontmatter`);
  fs.writeFileSync(path.join(root, SKILL), skill.replace(SKILL_VERSION, `$1"${version}"`));
}

function bump(part) {
  const [major, minor, patch] = parse(pluginVersion());
  const next = { major: `${major + 1}.0.0`, minor: `${major}.${minor + 1}.0`, patch: `${major}.${minor}.${patch + 1}` }[part];
  if (!next) throw new Error('bump takes patch, minor or major');
  write(next);
  return next;
}

function git(...args) {
  return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' });
}

function check(baseRef) {
  const errors = [];
  const pv = pluginVersion();
  const sv = skillVersion();
  try { parse(pv); } catch { errors.push(`${PLUGIN}: version ${JSON.stringify(pv)} is not x.y.z`); }
  if (sv === undefined) errors.push(`${SKILL}: frontmatter has no metadata.version`);
  else if (sv !== pv) errors.push(`${SKILL} metadata.version is ${sv} but ${PLUGIN} version is ${pv}. Set both with: node scripts/version.mjs set ${pv}`);

  if (baseRef && !errors.length) {
    const changed = git('diff', '--name-only', `${baseRef}...HEAD`, '--', SKILLS).trim();
    if (changed) {
      let base;
      try { base = pluginVersion(git('show', `${baseRef}:${PLUGIN}`)); } catch { base = undefined; }
      if (base && compare(pv, base) <= 0) {
        errors.push(
          `${SKILLS} changed since ${baseRef} but the version is still ${pv} (was ${base}).\n` +
          '  Bump it: node scripts/version.mjs bump minor   (SKILL.md, templates.md, new data source)\n' +
          '           node scripts/version.mjs bump patch   (small fixes; the regenerate workflow does this itself)');
      }
    }
  }

  if (errors.length) {
    for (const e of errors) console.error(`ERROR: ${e}`);
    process.exit(1);
  }
  console.log(`Version ${pv} OK`);
}

const [cmd, arg] = process.argv.slice(2);
try {
  if (!cmd) console.log(pluginVersion());
  else if (cmd === 'bump') console.log(bump(arg));
  else if (cmd === 'set') { write(arg); console.log(arg); }
  else if (cmd === 'check') check(arg);
  else throw new Error(`Unknown command ${cmd}. Use: bump <patch|minor|major> | set <x.y.z> | check [baseRef]`);
} catch (e) {
  console.error(`ERROR: ${e.message}`);
  process.exit(1);
}
