export interface ProjectInfo {
  readonly name: string;
  readonly targetAudience: string;
}

export function getProjectInfo(): ProjectInfo {
  return {
    name: 'Visco Company Profile',
    targetAudience:
      'Mahasiswa Prodi Teknik Informatika Telkom University Purwokerto',
  };
}
