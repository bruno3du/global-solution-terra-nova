export type AutonomyLevel = 'basic' | 'intermediate' | 'advanced';
export type SectorPriority = 'agro' | 'manufacturing' | 'tech' | 'mixed';

export interface SimulatorConfig {
  area: number;
  duration: number;
  autonomy: AutonomyLevel;
  sector: SectorPriority;
  investment: number;
}

export interface SimulatorResults {
  totalJobs: number;
  directJobs: number;
  indirectJobs: number;
  fiscalReturn: number;
  breakEvenYear: number;
  economicMultiplier: number;
  viabilityScore: number;
  jobsByYear: { year: number; direct: number; indirect: number }[];
}

const AUTONOMY_FACTORS: Record<AutonomyLevel, number> = {
  basic: 1.0,
  intermediate: 1.35,
  advanced: 1.7,
};

const SECTOR_MULTIPLIERS: Record<SectorPriority, number> = {
  agro: 1.15,
  manufacturing: 1.3,
  tech: 1.45,
  mixed: 1.2,
};

export function calculateSimulation(config: SimulatorConfig): SimulatorResults {
  const areaFactor = config.area / 500;
  const durationFactor = Math.sqrt(config.duration / 15);
  const autonomyFactor = AUTONOMY_FACTORS[config.autonomy];
  const sectorMultiplier = SECTOR_MULTIPLIERS[config.sector];
  const investmentFactor = config.investment / 2_000_000_000;

  const baseJobs = 127400 * areaFactor * sectorMultiplier * autonomyFactor * durationFactor;
  const totalJobs = Math.round(baseJobs);
  const directJobs = Math.round(totalJobs * 0.36);
  const indirectJobs = totalJobs - directJobs;

  const fiscalReturn = config.investment * 2.1 * autonomyFactor * sectorMultiplier * durationFactor;
  const annualReturn = fiscalReturn / config.duration;
  const breakEvenYear = Math.max(2, Math.min(config.duration, Math.round(config.investment / annualReturn)));

  const economicMultiplier = 1.8 + autonomyFactor * 0.4 + sectorMultiplier * 0.3 + investmentFactor * 0.5;

  const viabilityScore = Math.min(100, Math.round(
    (totalJobs / 2000) * 0.3 +
    (fiscalReturn / 1_000_000_000) * 8 * 0.25 +
    autonomyFactor * 15 * 0.2 +
    sectorMultiplier * 12 * 0.15 +
    (15 - breakEvenYear) * 2 * 0.1
  ));

  const yearPoints = [1, 3, 5, 10, 15].filter(y => y <= config.duration);
  const jobsByYear = yearPoints.map(year => {
    const progress = year / config.duration;
    const curve = Math.pow(progress, 0.7);
    return {
      year,
      direct: Math.round(directJobs * curve),
      indirect: Math.round(indirectJobs * curve),
    };
  });

  return {
    totalJobs,
    directJobs,
    indirectJobs,
    fiscalReturn,
    breakEvenYear,
    economicMultiplier,
    viabilityScore,
    jobsByYear,
  };
}

export const DEFAULT_SIM_CONFIG: SimulatorConfig = {
  area: 500,
  duration: 15,
  autonomy: 'intermediate',
  sector: 'mixed',
  investment: 2_000_000_000,
};
