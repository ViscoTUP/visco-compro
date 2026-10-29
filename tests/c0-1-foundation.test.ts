import { describe, expect, it } from 'vitest';
import { getProjectInfo } from '@/lib/project-info';

describe('C0-1: Project Foundation', () => {
  it('AC-CP-C01: should return valid project information without PII', () => {
    const info = getProjectInfo();
    expect(info.name).toBe('Visco Company Profile');
    expect(info.targetAudience).toContain('Teknik Informatika');
  });
});
