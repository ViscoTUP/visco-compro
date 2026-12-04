import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { faqItemSchema, loadFaqItems } from '@/lib/faq-content';
import {
  hasVerifiedProjects,
  loadVerifiedProjects,
  projectSchema,
} from '@/lib/projects-content';
import {
  filterTeamMembers,
  getMemberInitials,
  loadTeamMembers,
  TEAM_DIVISIONS,
  teamMemberSchema,
  type TeamDivision,
} from '@/lib/team-content';

const CONTENT_DIR = resolve(process.cwd(), 'src/content');

function readJsonFile(relativePath: string): unknown {
  const fullPath = resolve(CONTENT_DIR, relativePath);
  return JSON.parse(readFileSync(fullPath, 'utf-8')) as unknown;
}

describe('Content schemas and pure loaders: team, projects, & FAQ', () => {
  it('AC-CP-TEAM-01: loads real src/content/team.json ordered by priority and supports division filtering', () => {
    const rawTeam = readJsonFile('team.json') as unknown[];
    const members = loadTeamMembers(rawTeam);

    expect(members.map((member) => member.id)).toEqual([
      'lead-administrasi-funding',
      'lead-partnership-media',
      'lead-teknikal',
    ]);
    const expectedDivisions: readonly TeamDivision[] = [
      'lead',
      'inti',
      'ui-ux',
      'web-development',
      'mobile-development',
      'ai',
      'partnership',
      'media-creative',
      'funding',
    ];
    expect(TEAM_DIVISIONS).toEqual(expectedDivisions);
    expect(filterTeamMembers(members, 'inti')).toHaveLength(3);
    expect(filterTeamMembers(members, 'all')).toHaveLength(3);
    expect(filterTeamMembers(members, 'ui-ux')).toHaveLength(0);
  });

  it('AC-CP-TEAM-01: sorts team members by order, groups lead+inti under inti filter, and rejects invalid data', () => {
    const members = loadTeamMembers([
      {
        id: 'mentor-web',
        name: 'Siti Aminah',
        role: 'Manager Web Development',
        division: 'web-development',
        rank: 'manager',
        consent: false,
        order: 3,
      },
      {
        id: 'sekretaris',
        name: 'Rina Putri',
        role: 'Sekretaris',
        division: 'inti',
        rank: 'officer',
        consent: false,
        order: 2,
      },
      {
        id: 'lead-tech',
        name: 'Budi Santoso',
        role: 'Lead Teknikal',
        division: 'lead',
        rank: 'lead',
        consent: false,
        order: 1,
      },
    ]);

    expect(members.map((member) => member.order)).toEqual([1, 2, 3]);
    expect(filterTeamMembers(members, 'inti').map((m) => m.id)).toEqual([
      'lead-tech',
      'sekretaris',
    ]);
    expect(
      filterTeamMembers(members, 'web-development').map((m) => m.id),
    ).toEqual(['mentor-web']);

    expect(() => loadTeamMembers([])).toThrow();
    expect(() =>
      teamMemberSchema.parse({
        id: 'bad',
        name: 'Nama',
        role: 'Peran',
        division: 'invalid-div',
        rank: 'lead',
        consent: false,
        order: 1,
      }),
    ).toThrow();
  });

  it('AC-CP-TEAM-02: exposes photo only when consent is true and computes fallback initials', () => {
    const members = loadTeamMembers([
      {
        id: 'no-consent',
        name: 'Aedil Riski Ansyah',
        role: 'Lead Administrasi & Funding',
        division: 'lead',
        rank: 'lead',
        photo: '/images/aedil.webp',
        consent: false,
        order: 1,
      },
      {
        id: 'with-consent',
        name: 'Fatir Gibran',
        role: 'Lead Partnership & Media Creative',
        division: 'lead',
        rank: 'lead',
        photo: '/images/fatir.webp',
        consent: true,
        order: 2,
      },
    ]);

    expect(members[0]?.photo).toBeUndefined();
    expect(members[0]?.initials).toBe('AR');
    expect(members[1]?.photo).toBe('/images/fatir.webp');
    expect(members[1]?.initials).toBe('FG');
    expect(getMemberInitials('Marzhendo Galang S.')).toBe('MG');
    expect(getMemberInitials('Visco')).toBe('VI');
    expect(getMemberInitials('   ')).toBe('?');
  });

  it('AC-CP-HOME-04: handles empty real projects.json and filters only verified projects sorted by order', () => {
    const rawProjects = readJsonFile('projects.json') as unknown[];
    const realProjects = loadVerifiedProjects(rawProjects);
    expect(realProjects).toEqual([]);
    expect(hasVerifiedProjects(realProjects)).toBe(false);

    const mixedProjects = loadVerifiedProjects([
      {
        id: 'proj-2',
        title: 'Asisten Dokumen RAG',
        pathSlug: 'ai',
        builders: 'Tim Batch 1 AI',
        cohortLabel: 'Batch 1',
        summary:
          'Aplikasi tanya-jawab dokumen akademik memakai Python dan Langflow.',
        demoUrl: 'https://example.com/rag',
        verified: true,
        order: 2,
      },
      {
        id: 'proj-draft',
        title: 'Draft Belum Verifikasi',
        pathSlug: 'web-development',
        builders: 'Peserta Uji',
        cohortLabel: 'Batch 1',
        summary: 'Proyek belum diverifikasi oleh mentor.',
        verified: false,
        order: 1,
      },
      {
        id: 'proj-1',
        title: 'Peta Kurikulum IF',
        pathSlug: 'web-development',
        builders: 'Tim Batch 1 Web',
        cohortLabel: 'Batch 1',
        summary:
          'Web interaktif penelusuran mata kuliah dan prasyarat prodi IF.',
        repoUrl: 'https://github.com/visco/peta-kurikulum',
        verified: true,
        order: 1,
      },
    ]);

    expect(hasVerifiedProjects(mixedProjects)).toBe(true);
    expect(mixedProjects.map((item) => item.id)).toEqual(['proj-1', 'proj-2']);

    expect(() =>
      projectSchema.parse({
        id: 'bad-url',
        title: 'Bad Project',
        pathSlug: 'ui-ux',
        builders: 'Tim',
        cohortLabel: 'Batch 1',
        summary: 'Ringkasan singkat',
        demoUrl: 'javascript:alert(1)',
        verified: true,
        order: 1,
      }),
    ).toThrow();
  });

  it('AC-CP-HOME-06 & AC-CP-REL-01: loads real src/content/faq.json sorted by order and rejects empty or placeholder FAQ', () => {
    const rawFaq = readJsonFile('faq.json') as unknown[];
    const shuffled = [...rawFaq].reverse();
    const faqItems = loadFaqItems(shuffled);

    expect(faqItems).toHaveLength(5);
    expect(faqItems.map((item) => item.order)).toEqual([1, 2, 3, 4, 5]);
    expect(() => loadFaqItems([])).toThrow();
    expect(() =>
      faqItemSchema.parse({
        id: 'faq-placeholder',
        question: '[ISI] pertanyaan',
        answer: 'Jawaban valid',
        order: 1,
      }),
    ).toThrow();
  });
});
