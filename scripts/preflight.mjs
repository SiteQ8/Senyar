// Before a release: the bundle is fresh, the tests pass, and the name and the domain agree everywhere.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const problems = [];
const run = (args) => spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit' }).status === 0;

if (!run(['scripts/build.mjs', '--check'])) problems.push('docs/data/bundle.json is out of date');
const tests = readdirSync(join(root, 'test')).filter((f) => f.endsWith('.test.mjs')).map((f) => join('test', f));
if (!run(['--test', ...tests])) problems.push('tests failed');

const project = JSON.parse(readFileSync(join(root, 'data/src/project.json'), 'utf8'));
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
if (pkg.name !== project.slug) problems.push('package.json name does not match project.json slug');
const cname = existsSync(join(root, 'docs/CNAME')) ? readFileSync(join(root, 'docs/CNAME'), 'utf8').trim() : '';
if (cname !== project.domain) problems.push(`docs/CNAME (${cname || 'missing'}) does not match ${project.domain}`);

if (problems.length) {
  console.error(`\nPreflight failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('\nPreflight passed.');
