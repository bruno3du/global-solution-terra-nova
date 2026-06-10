export type ScoreTier = 'high' | 'medium-high' | 'medium' | 'unanalyzed';

export function getScoreTier(score: number | null): ScoreTier {
  if (score === null) return 'unanalyzed';
  if (score >= 75) return 'high';
  if (score >= 50) return 'medium-high';
  if (score >= 25) return 'medium';
  return 'unanalyzed';
}

export function getScoreColor(score: number | null): string {
  if (score === null) return '#1a2235';
  if (score >= 75) return '#00D4B4';
  if (score >= 50) return '#2D7DD2';
  if (score >= 25) return '#F5A623';
  return '#1a2235';
}

export function getScoreLabel(score: number | null): string {
  if (score === null) return 'Não analisado';
  if (score >= 75) return 'Alto potencial';
  if (score >= 50) return 'Médio-alto';
  if (score >= 25) return 'Médio';
  return 'Baixo potencial';
}

export function getStatusBadge(score: number): { label: string; color: string } {
  if (score >= 75) return { label: 'ALTO POTENCIAL', color: '#00D4B4' };
  if (score >= 50) return { label: 'POTENCIAL MODERADO', color: '#2D7DD2' };
  if (score >= 25) return { label: 'EM DESENVOLVIMENTO', color: '#F5A623' };
  return { label: 'BAIXO POTENCIAL', color: '#8B92A5' };
}
