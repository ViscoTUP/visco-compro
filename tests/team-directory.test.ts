import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadSiteContent } from '@/lib/site-content';
import { loadTeamMembers } from '@/lib/team-content';
import {
  buildTeamDirectoryModel,
  TEAM_FILTER_TABS,
} from '@/lib/team-directory';

const CONTENT_DIR = resolve(process.cwd(), 'src/content');
const readJson = (path: string): unknown =>
  JSON.parse(readFileSync(resolve(CONTENT_DIR, path), 'utf-8')) as unknown;

describe('Team directory page (/pengurus) view models', () => {
  it('AC-CP-TEAM-01: defines all 9 division filter tabs and orders real 3 Leads correctly', () => {
    const site = loadSiteContent(readJson('site.json'));
    const members = loadTeamMembers(readJson('team.json') as unknown[]);
    const directory = buildTeamDirectoryModel(members, site);

    expect(TEAM_FILTER_TABS.map(([, label]) => label)).toEqual([
      'Semua',
      'Inti',
      'UI/UX',
      'Web Dev',
      'Mobile Dev',
      'Applied AI',
      'Partnership',
      'Media Creative',
      'Funding',
    ]);

    expect(directory.showInti).toBe(true);
    expect(directory.leads.map((lead) => lead.name)).toEqual([
      'Aedil Riski Ansyah',
      'Fatir Gibran',
      'Marzhendo Galang S.',
    ]);
    expect(directory.leads.map((lead) => lead.scopeLine)).toEqual([
      'Membawahi Administrasi & Funding',
      'Membawahi Partnership & Media Creative',
      'Membawahi Divisi Teknikal',
    ]);
    expect(directory.officers.map((officer) => officer.roleLabel)).toEqual([
      'Sekretaris',
      'Bendahara',
    ]);
    expect(directory.sections[0]?.groups.map((g) => g.division)).toEqual([
      'ui-ux',
      'web-development',
      'mobile-development',
      'ai',
    ]);
    expect(directory.sections[1]?.groups.map((g) => g.division)).toEqual([
      'partnership',
      'media-creative',
      'funding',
    ]);
    expect(directory.collaboration.ctaHref).toBe(site.socials.instagram);
  });

  it('AC-CP-TEAM-01: filters Inti, Path, and Operational sections cleanly by filter key', () => {
    const site = loadSiteContent(readJson('site.json'));
    const members = loadTeamMembers(readJson('team.json') as unknown[]);

    const intiOnly = buildTeamDirectoryModel(members, site, 'inti');
    expect(intiOnly.showInti).toBe(true);
    expect(intiOnly.leads).toHaveLength(3);
    expect(intiOnly.sections).toHaveLength(0);

    const uiuxOnly = buildTeamDirectoryModel(members, site, 'ui-ux');
    expect(uiuxOnly.showInti).toBe(false);
    expect(uiuxOnly.sections).toHaveLength(1);
    expect(uiuxOnly.sections[0]?.groups.map((g) => g.division)).toEqual([
      'ui-ux',
    ]);

    const fundingOnly = buildTeamDirectoryModel(members, site, 'funding');
    expect(fundingOnly.showInti).toBe(false);
    expect(fundingOnly.sections).toHaveLength(1);
    expect(fundingOnly.sections[0]?.groups.map((g) => g.division)).toEqual([
      'funding',
    ]);
  });

  it('AC-CP-TEAM-02: enforces consent=true photo gating for leads, officers, and division slots', () => {
    const site = loadSiteContent(readJson('site.json'));
    const members = loadTeamMembers([
      {
        id: 'lead-1',
        name: 'Aedil Riski Ansyah',
        role: 'Lead Bidang Administrasi & Funding',
        scope: 'Membawahi Administrasi & Funding',
        division: 'lead',
        rank: 'lead',
        photo: '/images/aedil.webp',
        consent: false,
        order: 1,
      },
      {
        id: 'sek-1',
        name: 'Nadia Kusuma',
        role: 'Sekretaris',
        division: 'inti',
        rank: 'officer',
        photo: '/images/nadia.webp',
        consent: true,
        order: 4,
      },
      {
        id: 'mgr-ai',
        name: 'Raka Pratama',
        role: 'Manager Applied AI',
        division: 'ai',
        rank: 'manager',
        photo: '/images/raka.webp',
        consent: false,
        order: 5,
      },
      {
        id: 'stf-partner',
        name: 'Dina Larasati',
        role: 'Staff Partnership',
        division: 'partnership',
        rank: 'staff',
        photo: '/images/dina.webp',
        consent: true,
        order: 6,
      },
    ]);

    const directory = buildTeamDirectoryModel(members, site);
    expect(directory.leads[0]).toMatchObject({
      photo: undefined,
      initials: 'AR',
    });
    expect(directory.officers[0]).toMatchObject({
      name: 'Nadia Kusuma',
      photo: '/images/nadia.webp',
      isPending: false,
    });
    expect(directory.officers[1]).toMatchObject({ isPending: true });

    const aiGroup = directory.sections[0]?.groups.find(
      (g) => g.division === 'ai',
    );
    expect(aiGroup?.slots).toMatchObject([
      { name: 'Raka Pratama', photo: undefined, initials: 'RP' },
      { isPending: true },
    ]);

    const partnerGroup = directory.sections[1]?.groups.find(
      (g) => g.division === 'partnership',
    );
    expect(partnerGroup?.slots).toMatchObject([
      { isPending: true },
      { name: 'Dina Larasati', photo: '/images/dina.webp' },
    ]);
  });
});
