import type { BrazilState, ScoreMode } from '../data/mockData';

interface GeoFeatureCollection {
  type: 'FeatureCollection';
  features: Array<{ type: string; properties?: Record<string, unknown>; geometry: unknown }>;
}
import { brazilStates, getStateScore } from '../data/mockData';
import { getScoreColor } from './scoreColors';

const stateById = new Map(brazilStates.map(s => [s.id, s]));

export function enrichBrazilGeoJson(
  geojson: GeoFeatureCollection,
  scoreMode: ScoreMode,
  selectedStateId?: string,
  hoveredStateId?: string,
): GeoFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: geojson.features.map(feature => {
      const sigla = feature.properties?.sigla as string | undefined;
      const state = sigla ? stateById.get(sigla) : undefined;
      const score = state ? getStateScore(state, scoreMode) : null;
      const fillColor = getScoreColor(score);
      const isSelected = sigla === selectedStateId;
      const isHovered = sigla === hoveredStateId;

      return {
        ...feature,
        properties: {
          ...feature.properties,
          stateId: sigla ?? '',
          stateName: state?.name ?? feature.properties?.name ?? '',
          sector: state?.sector ?? '-',
          score: score ?? -1,
          fillColor,
          fillOpacity: isHovered || isSelected ? 0.92 : 0.78,
          lineColor: isSelected ? '#00D4B4' : isHovered ? '#2D7DD2' : 'rgba(255,255,255,0.18)',
          lineWidth: isSelected ? 2.5 : isHovered ? 1.8 : 0.8,
          regionId: state?.regionId ?? null,
        },
      };
    }),
  };
}

export function getStateFromFeature(properties: Record<string, unknown>): BrazilState | null {
  const stateId = properties.stateId as string;
  if (!stateId) return null;
  return stateById.get(stateId) ?? null;
}
