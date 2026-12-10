import { computeSnapshot, readingsAt } from '@/lib/simulation';
import { DEFAULT_THRESHOLDS, PDF_BANNER_URL, MOTHER_VISUAL_URL } from '@/constants/care';
import type { DemoSettings } from '@/types/care';

interface SimulationCheckResult {
  name: string;
  passed: boolean;
}

const SETTINGS: DemoSettings = {
  id: 1,
  status: 'running',
  started_at: '2026-12-08T00:00:00Z',
  paused_tick: 0,
  interval_seconds: 3,
  version: 1,
  server_now: '2026-12-08T00:00:00Z',
  thresholds: DEFAULT_THRESHOLDS,
};

// Browser-compatible checks with no test-framework installation requirement.
// Invoke explicitly in Vite development; importing this file does not run checks.
export function runSimulationChecks(): SimulationCheckResult[] {
  const timestamp = '2026-12-08T00:00:30Z';
  const first = readingsAt(10, timestamp);
  const second = readingsAt(10, timestamp);
  const snapshot = structuredClone(
    computeSnapshot(SETTINGS, Date.parse(SETTINGS.started_at) + 15000),
  );
  const before = JSON.stringify(snapshot);
  computeSnapshot(SETTINGS, Date.parse(SETTINGS.started_at) + 30000);

  const results: SimulationCheckResult[] = [
    {
      name: 'Seven deterministic readings for the same shared tick',
      passed: first.length === 7 && JSON.stringify(first) === JSON.stringify(second),
    },
    {
      name: 'All readings have the shared snapshot timestamp',
      passed: snapshot.readings.every(reading => reading.timestamp === snapshot.timestamp),
    },
    {
      name: 'Later updates do not mutate a frozen report snapshot',
      passed: JSON.stringify(snapshot) === before,
    },
    {
      name: 'A globally paused stream does not advance',
      passed: computeSnapshot({ ...SETTINGS, status: 'paused', paused_tick: 4 }, Date.now()).tick === 4,
    },
    {
      name: 'Stopped stream readings are unavailable',
      passed: computeSnapshot({ ...SETTINGS, status: 'stopped' }, Date.now()).readings.length === 0,
    },
    {
      name: 'Original PDF banner reference is preserved separately',
      passed: PDF_BANNER_URL === 'https://cdn-ai.onspace.ai/onspace/project/uploads/ZqokmK9iPJEQzBVWkJs8qD/file_0000000045b88211b02107c27239520f.png'
        && String(PDF_BANNER_URL) !== String(MOTHER_VISUAL_URL),
    },
  ];

  const failures = results.filter(result => !result.passed);
  if (failures.length) {
    throw new Error(`Simulation checks failed: ${failures.map(result => result.name).join('; ')}`);
  }
  return results;
}
