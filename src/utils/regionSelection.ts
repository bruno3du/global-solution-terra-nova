import type { Region } from '../data/mockData';
import { regions, hotZones, brazilStates, getRegionById } from '../data/mockData';

const INFLUENCE_RADIUS_KM = 220;

export interface RegionZone {
  regionId: string;
  label: string;
  lng: number;
  lat: number;
  radiusKm: number;
  states: string[];
}

export const regionZones: RegionZone[] = hotZones.map(zone => {
  const region = getRegionById(zone.regionId);
  return {
    regionId: zone.regionId,
    label: zone.label,
    lng: zone.lng,
    lat: zone.lat,
    radiusKm: INFLUENCE_RADIUS_KM,
    states: region?.states ?? [],
  };
});

function toRad(deg: number) {
  return (deg * Math.PI) / 180;
}

export function haversineKm(lng1: number, lat1: number, lng2: number, lat2: number): number {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function getRegionsForState(stateId: string): Region[] {
  return regions.filter(r => r.states.includes(stateId));
}

type ZoneMatch = { zone: RegionZone; distance: number; region: Region };

export function resolveRegionAtPoint(
  lng: number,
  lat: number,
  stateId?: string,
): { region: Region | null; zone: RegionZone | null } {
  if (!Number.isFinite(lng) || !Number.isFinite(lat)) {
    return { region: null, zone: null };
  }

  const zoneMatches: ZoneMatch[] = regionZones
    .map(entry => {
      const region = getRegionById(entry.regionId);
      if (!region) return null;
      return {
        zone: entry,
        distance: haversineKm(lng, lat, entry.lng, entry.lat),
        region,
      };
    })
    .filter((match): match is ZoneMatch =>
      match !== null && match.distance <= match.zone.radiusKm,
    )
    .sort((a, b) => a.distance - b.distance);

  if (zoneMatches.length > 0) {
    return { region: zoneMatches[0].region, zone: zoneMatches[0].zone };
  }

  if (stateId) {
    const stateRegions = getRegionsForState(stateId);
    if (stateRegions.length === 0) return { region: null, zone: null };

    const nearest = stateRegions
      .map(region => {
        const zone = regionZones.find(z => z.regionId === region.id);
        if (!zone) return { region, distance: Infinity, zone: null as RegionZone | null };
        return {
          region,
          distance: haversineKm(lng, lat, zone.lng, zone.lat),
          zone,
        };
      })
      .sort((a, b) => a.distance - b.distance)[0];

    if (!nearest) return { region: null, zone: null };

    return { region: nearest.region, zone: nearest.zone };
  }

  return { region: null, zone: null };
}

export function getNearestZone(lng: number, lat: number, stateId?: string): RegionZone | null {
  if (!Number.isFinite(lng) || !Number.isFinite(lat)) return null;

  const candidates = regionZones
    .filter(z => !stateId || z.states.includes(stateId))
    .map(entry => ({ zone: entry, distance: haversineKm(lng, lat, entry.lng, entry.lat) }))
    .sort((a, b) => a.distance - b.distance);

  return candidates[0]?.zone ?? null;
}

export function createCirclePolygon(
  lng: number,
  lat: number,
  radiusKm: number,
  points = 48,
): number[][][] {
  const coords: number[][] = [];
  const latRad = toRad(lat);
  const degPerKmLat = 1 / 111.32;
  const degPerKmLng = 1 / (111.32 * Math.cos(latRad));

  for (let i = 0; i <= points; i++) {
    const angle = (i / points) * 2 * Math.PI;
    coords.push([
      lng + Math.cos(angle) * radiusKm * degPerKmLng,
      lat + Math.sin(angle) * radiusKm * degPerKmLat,
    ]);
  }

  return [coords];
}

export function buildSubRegionGeoJson(
  selectedRegionId?: string,
  hoveredRegionId?: string,
): GeoFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: regionZones.map(zone => {
      const region = getRegionById(zone.regionId);
      const isSelected = zone.regionId === selectedRegionId;
      const isHovered = zone.regionId === hoveredRegionId;
      const score = region?.score ?? 0;

      let fillColor = '#00D4B4';
      if (score < 50) fillColor = '#F5A623';
      else if (score < 75) fillColor = '#2D7DD2';

      return {
        type: 'Feature',
        properties: {
          regionId: zone.regionId,
          label: zone.label,
          fillColor,
          fillOpacity: isSelected ? 0.28 : isHovered ? 0.22 : 0.12,
          lineColor: isSelected ? '#00D4B4' : isHovered ? '#2D7DD2' : 'rgba(255,255,255,0.25)',
          lineWidth: isSelected ? 2.5 : isHovered ? 2 : 1.2,
        },
        geometry: {
          type: 'Polygon',
          coordinates: createCirclePolygon(zone.lng, zone.lat, zone.radiusKm),
        },
      };
    }),
  };
}

interface GeoFeatureCollection {
  type: 'FeatureCollection';
  features: Array<{
    type: string;
    properties: Record<string, unknown>;
    geometry: { type: string; coordinates: number[][][] };
  }>;
}

export function getStateById(stateId: string) {
  return brazilStates.find(s => s.id === stateId) ?? null;
}
