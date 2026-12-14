import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const tracker = fileURLToPath(new URL('./solar-tracker.mjs', import.meta.url));

test('tracker summarizes synthetic data without changing it', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'portfolio-tracker-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));

  const database = join(dir, 'demo.json');
  const demo = JSON.stringify([
    { date: '2026-01-01', store: 'Demo A', people: 8, roofs: 4, pitches: 3, leads: 2, appointments: 1 },
    { date: '2026-01-02', store: 'Demo B', people: 12, roofs: 5, pitches: 3, leads: 3, appointments: 1 },
  ]);
  writeFileSync(database, demo);

  const summarize = (...args) => execFileSync(process.execPath, [tracker, 'summary', ...args], {
    env: { ...process.env, SOLAR_TRACKER_DB: database },
    encoding: 'utf8',
    timeout: 5000,
  }).trimEnd().split(/\r?\n/);

  assert.deepEqual(summarize('--all').slice(0, 9), [
    'All-time summary', 'Entries: 2', 'People: 20', 'Roofs: 9', 'Pitches: 6',
    'Leads: 5', 'Appointments: 2', 'Lead rate: 25.0%', 'Appointment rate: 10.0%',
  ]);
  assert.deepEqual(summarize('--date', '2026-01-01').slice(0, 9), [
    'Summary for 2026-01-01', 'Entries: 1', 'People: 8', 'Roofs: 4', 'Pitches: 3',
    'Leads: 2', 'Appointments: 1', 'Lead rate: 25.0%', 'Appointment rate: 12.5%',
  ]);
  assert.equal(readFileSync(database, 'utf8'), demo);
});
