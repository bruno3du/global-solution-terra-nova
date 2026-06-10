export type ViewId = 'map' | 'region' | 'irar' | 'social' | 'simulator';
export type ScoreMode = 'economic' | 'social' | 'composite';

export interface Region {
  id: string;
  name: string;
  shortName: string;
  states: string[];
  score: number;
  sector: string;
  jobs: number;
  fiscalReturn: number;
  climateRisk: number;
  subtitle: string;
}

export interface BrazilState {
  id: string;
  name: string;
  score: number | null;
  sector: string;
  regionId: string | null;
}

export interface HotZone {
  lng: number;
  lat: number;
  label: string;
  regionId: string;
}

export interface IrarDimension {
  id: string;
  name: string;
  weight: number;
  subIndicators: string[];
  dataSource: string;
  score: number;
  benchmark: number;
}

export const VIEW_LABELS: Record<ViewId, string> = {
  map: 'Mapa Inteligente',
  region: 'Análise de Região',
  irar: 'Índice IRAR',
  social: 'Impacto Social',
  simulator: 'Simulador ZEE',
};

export const regions: Region[] = [
  {
    id: 'matopiba',
    name: 'MATOPIBA Economic Zone',
    shortName: 'MATOPIBA',
    states: ['MA', 'TO', 'PI', 'BA'],
    score: 84,
    sector: 'Agroindustrial',
    jobs: 127400,
    fiscalReturn: 4_200_000_000,
    climateRisk: 23,
    subtitle: 'Fronteira agrícola com infraestrutura emergente',
  },
  {
    id: 'triangulo-mineiro',
    name: 'Triângulo Mineiro',
    shortName: 'Triângulo Mineiro',
    states: ['MG'],
    score: 79,
    sector: 'Industrial',
    jobs: 94000,
    fiscalReturn: 3_100_000_000,
    climateRisk: 31,
    subtitle: 'Polo industrial e logístico do Centro-Oeste mineiro',
  },
  {
    id: 'norte-gaucho',
    name: 'Norte Gaúcho',
    shortName: 'Norte Gaúcho',
    states: ['RS'],
    score: 76,
    sector: 'Agroindustrial + Tech',
    jobs: 68000,
    fiscalReturn: 2_400_000_000,
    climateRisk: 28,
    subtitle: 'Corredor agro-tech entre RS e fronteira',
  },
  {
    id: 'sul-maranhao',
    name: 'Sul do Maranhão',
    shortName: 'Sul do Maranhão',
    states: ['MA'],
    score: 72,
    sector: 'Agroindustrial',
    jobs: 52000,
    fiscalReturn: 1_800_000_000,
    climateRisk: 35,
    subtitle: 'Expansão agrícola com acesso ao Arco Norte',
  },
  {
    id: 'vale-pariba',
    name: 'Vale do Paraíba',
    shortName: 'Vale do Paraíba',
    states: ['SP', 'RJ'],
    score: 71,
    sector: 'Logístico',
    jobs: 112000,
    fiscalReturn: 3_800_000_000,
    climateRisk: 19,
    subtitle: 'Corredor logístico SP-RJ com infraestrutura consolidada',
  },
  {
    id: 'carajas',
    name: 'Carajás',
    shortName: 'Carajás',
    states: ['PA'],
    score: 68,
    sector: 'Mineral/Industrial',
    jobs: 89000,
    fiscalReturn: 5_100_000_000,
    climateRisk: 42,
    subtitle: 'Complexo mineral e industrial da Amazônia Oriental',
  },
  {
    id: 'sertao-central',
    name: 'Sertão Central',
    shortName: 'Sertão Central',
    states: ['CE'],
    score: 42,
    sector: 'Energias Renováveis',
    jobs: 34000,
    fiscalReturn: 890_000_000,
    climateRisk: 58,
    subtitle: 'Potencial eólico e solar do sertão cearense',
  },
  {
    id: 'jequitinhonha',
    name: 'Vale do Jequitinhonha',
    shortName: 'Vale do Jequitinhonha',
    states: ['MG'],
    score: 38,
    sector: 'Agrícola',
    jobs: 28000,
    fiscalReturn: 620_000_000,
    climateRisk: 45,
    subtitle: 'Agricultura familiar com vocação para agroindústria',
  },
];

export const brazilStates: BrazilState[] = [
  { id: 'RR', name: 'Roraima', score: null, sector: '-', regionId: null },
  { id: 'AP', name: 'Amapá', score: null, sector: '-', regionId: null },
  { id: 'AM', name: 'Amazonas', score: 55, sector: 'Florestal', regionId: null },
  { id: 'PA', name: 'Pará', score: 68, sector: 'Mineral/Industrial', regionId: 'carajas' },
  { id: 'AC', name: 'Acre', score: null, sector: '-', regionId: null },
  { id: 'RO', name: 'Rondônia', score: null, sector: '-', regionId: null },
  { id: 'TO', name: 'Tocantins', score: 84, sector: 'Agroindustrial', regionId: 'matopiba' },
  { id: 'MA', name: 'Maranhão', score: 72, sector: 'Agroindustrial', regionId: 'sul-maranhao' },
  { id: 'PI', name: 'Piauí', score: 84, sector: 'Agroindustrial', regionId: 'matopiba' },
  { id: 'CE', name: 'Ceará', score: 42, sector: 'Energias Renováveis', regionId: 'sertao-central' },
  { id: 'RN', name: 'Rio Grande do Norte', score: null, sector: '-', regionId: null },
  { id: 'PB', name: 'Paraíba', score: null, sector: '-', regionId: null },
  { id: 'PE', name: 'Pernambuco', score: null, sector: '-', regionId: null },
  { id: 'AL', name: 'Alagoas', score: null, sector: '-', regionId: null },
  { id: 'SE', name: 'Sergipe', score: null, sector: '-', regionId: null },
  { id: 'BA', name: 'Bahia', score: 84, sector: 'Agroindustrial', regionId: 'matopiba' },
  { id: 'MT', name: 'Mato Grosso', score: 62, sector: 'Agroindustrial', regionId: null },
  { id: 'GO', name: 'Goiás', score: 58, sector: 'Agroindustrial', regionId: null },
  { id: 'DF', name: 'Distrito Federal', score: null, sector: '-', regionId: null },
  { id: 'MS', name: 'Mato Grosso do Sul', score: 55, sector: 'Agroindustrial', regionId: null },
  { id: 'MG', name: 'Minas Gerais', score: 79, sector: 'Industrial', regionId: 'triangulo-mineiro' },
  { id: 'ES', name: 'Espírito Santo', score: null, sector: '-', regionId: null },
  { id: 'RJ', name: 'Rio de Janeiro', score: 71, sector: 'Logístico', regionId: 'vale-pariba' },
  { id: 'SP', name: 'São Paulo', score: 71, sector: 'Logístico', regionId: 'vale-pariba' },
  { id: 'PR', name: 'Paraná', score: 58, sector: 'Industrial', regionId: null },
  { id: 'SC', name: 'Santa Catarina', score: null, sector: '-', regionId: null },
  { id: 'RS', name: 'Rio Grande do Sul', score: 76, sector: 'Agroindustrial + Tech', regionId: 'norte-gaucho' },
];

export const hotZones: HotZone[] = [
  { lng: -45.5, lat: -8.0, label: 'MATOPIBA Core', regionId: 'matopiba' },
  { lng: -45.8, lat: -5.2, label: 'Sul do Maranhão', regionId: 'sul-maranhao' },
  { lng: -47.5, lat: -18.5, label: 'Triângulo Mineiro', regionId: 'triangulo-mineiro' },
  { lng: -54.0, lat: -28.0, label: 'Norte Gaúcho', regionId: 'norte-gaucho' },
  { lng: -45.5, lat: -23.2, label: 'Vale do Paraíba', regionId: 'vale-pariba' },
  { lng: -50.0, lat: -6.0, label: 'Carajás', regionId: 'carajas' },
  { lng: -39.5, lat: -5.5, label: 'Sertão Central', regionId: 'sertao-central' },
  { lng: -42.0, lat: -16.5, label: 'Jequitinhonha', regionId: 'jequitinhonha' },
];

export function getRegionsForState(stateId: string): Region[] {
  return regions.filter(r => r.states.includes(stateId));
}

export const irarDimensions: IrarDimension[] = [
  {
    id: 'pe',
    name: 'Potencial Econômico',
    weight: 30,
    subIndicators: ['Aptidão agrícola', 'Vocação industrial', 'Acesso a mercados'],
    dataSource: 'Copernicus/Sentinel-2 + IBGE',
    score: 88,
    benchmark: 82,
  },
  {
    id: 'il',
    name: 'Infraestrutura e Logística',
    weight: 25,
    subIndicators: ['Rodovias', 'Ferrovias', 'Distância de porto', 'Energia'],
    dataSource: 'OpenStreetMap + ANTT + ANEEL',
    score: 72,
    benchmark: 78,
  },
  {
    id: 'ch',
    name: 'Capital Humano',
    weight: 20,
    subIndicators: ['PEA disponível', 'Escolaridade', 'Migração laboral'],
    dataSource: 'IBGE Censo + RAIS',
    score: 79,
    benchmark: 75,
  },
  {
    id: 'rc',
    name: 'Risco Climático',
    weight: 15,
    subIndicators: ['Precipitação', 'Temperatura', 'Eventos extremos históricos'],
    dataSource: 'INMET + NASA POWER',
    score: 77,
    benchmark: 70,
  },
  {
    id: 'ar',
    name: 'Ambiente Regulatório',
    weight: 10,
    subIndicators: ['Facilidade de licenciamento', 'Marcos legais existentes'],
    dataSource: 'Doing Business estadual + SNIS',
    score: 91,
    benchmark: 85,
  },
];

export const radarData = {
  axes: ['Agronegócio', 'Logística', 'Infraestrutura', 'Conectividade', 'Mão de Obra', 'Mercado'],
  region: [92, 68, 72, 55, 81, 78],
  benchmark: [85, 82, 88, 75, 70, 90],
};

export const pibTimeSeries = [
  { year: 2024, semZee: 12.4, conservador: 12.4, agressivo: 12.4 },
  { year: 2025, semZee: 13.1, conservador: 14.2, agressivo: 15.8 },
  { year: 2026, semZee: 13.8, conservador: 16.5, agressivo: 19.2 },
  { year: 2027, semZee: 14.5, conservador: 19.1, agressivo: 23.5 },
  { year: 2028, semZee: 15.2, conservador: 22.0, agressivo: 28.4 },
  { year: 2029, semZee: 15.9, conservador: 25.2, agressivo: 34.1 },
  { year: 2030, semZee: 16.6, conservador: 28.8, agressivo: 40.5 },
  { year: 2031, semZee: 17.3, conservador: 32.5, agressivo: 47.2 },
  { year: 2032, semZee: 18.0, conservador: 36.4, agressivo: 54.0 },
  { year: 2033, semZee: 18.7, conservador: 40.5, agressivo: 61.2 },
  { year: 2034, semZee: 19.4, conservador: 44.8, agressivo: 68.8 },
];

export const landUseData = [
  { label: 'Agricultura', value: 42, color: '#4CAF50' },
  { label: 'Pastagem', value: 28, color: '#F5A623' },
  { label: 'Vegetação', value: 22, color: '#00D4B4' },
  { label: 'Urbano', value: 8, color: '#2D7DD2' },
];

export const socialMetrics = [
  { label: 'Empregos Diretos', value: '45.200', detail: 'Setor industrial e agro', icon: 'users' },
  { label: 'Empregos Indiretos', value: '82.100', detail: 'Serviços e comércio local', icon: 'users' },
  { label: 'Redução do Êxodo Rural', value: '-34%', detail: 'Em 10 anos', icon: 'trending' },
  { label: 'Variação IDH Regional', value: '+0.089', detail: 'De 0.612 para 0.701', icon: 'heart' },
  { label: 'Famílias com Renda Formal', value: '+28.400', detail: 'Novo acesso à economia formal', icon: 'home' },
  { label: 'Redução Gini Regional', value: '-0.047', detail: 'Mais equidade de renda', icon: 'scale' },
];

export const inactionComparison = [
  { metric: 'Transferências federais necessárias', semZee: 'R$ 18,4 bilhões', comZee: 'R$ 4,2 bilhões', positive: true },
  { metric: 'Migrantes para capital', semZee: '142.000 pessoas', comZee: '38.000 pessoas', positive: true },
  { metric: 'Custo de serviços públicos', semZee: 'R$ 9,8 bilhões', comZee: 'R$ 3,1 bilhões', positive: true },
  { metric: 'Arrecadação perdida', semZee: 'R$ 12,6 bilhões', comZee: 'R$ 1,4 bilhões', positive: true },
];

export const socialTimeline = [
  { period: 'Ano 1–2', title: 'Fundação', description: 'Infraestrutura básica, primeiras empresas instaladas' },
  { period: 'Ano 3–4', title: 'Aceleração', description: '15.000 empregos diretos, renda média sobe 18%' },
  { period: 'Ano 5–6', title: 'Consolidação', description: 'Polo consolidado, IDH cruza 0.650' },
  { period: 'Ano 7–10', title: 'Autossustentabilidade', description: 'Retorno fiscal supera investimento inicial' },
];

export const referenceCases = [
  {
    title: 'MATOPIBA vs Shenzhen 1980',
    comparison: [
      { label: 'População', before: '2,1M hab.', after: '30K hab. (1980)' },
      { label: 'Renda per capita', before: 'R$ 1.840/mês', after: 'US$ 200/ano' },
      { label: 'Infraestrutura', before: 'Emergente', after: 'Inexistente' },
    ],
    insight: 'MATOPIBA parte de base mais sólida que Shenzhen em 1980, com vantagem agroclimática.',
  },
  {
    title: 'Zona Franca de Manaus',
    comparison: [
      { label: 'Empregos (antes)', before: '12.000', after: '—' },
      { label: 'Empregos (depois)', before: '—', after: '580.000' },
      { label: 'PIB regional', before: 'R$ 2,1 bi', after: 'R$ 89 bi' },
    ],
    insight: 'Modelo de ZEE com incentivos fiscais gerou multiplicador de 48x em empregos em 50 anos.',
  },
  {
    title: 'Medellín — Transformação Social',
    comparison: [
      { label: 'Homicídios/100k', before: '380', after: '21' },
      { label: 'IDH', before: '0.72', after: '0.83' },
      { label: 'Empregos formais', before: '340K', after: '1,2M' },
    ],
    insight: 'Investimento territorial coordenado reverteu êxodo e elevou qualidade de vida mensurável.',
  },
];

export const sectors = [
  'Todos os setores',
  'Agroindustrial',
  'Industrial',
  'Logístico',
  'Tecnológico',
  'Energias Renováveis',
  'Mineral/Industrial',
];

export function getRegionById(id: string): Region | undefined {
  return regions.find(r => r.id === id);
}

export function getTopRegions(limit = 5, minScore = 0, sector?: string): Region[] {
  return regions
    .filter(r => r.score >= minScore)
    .filter(r => !sector || sector === 'Todos os setores' || r.sector.includes(sector.split('/')[0]))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function getStateScore(state: BrazilState, mode: ScoreMode): number | null {
  if (state.score === null) return null;
  switch (mode) {
    case 'economic':
      return Math.min(100, Math.round(state.score * 1.05));
    case 'social':
      return Math.max(0, Math.round(state.score * 0.92));
    default:
      return state.score;
  }
}
