import { useCallback, useEffect, useMemo, useState } from 'react';
import Map, { Source, Layer, Marker } from 'react-map-gl/maplibre';
import type { MapLayerMouseEvent } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { ScoreMode, BrazilState, Region } from '../../data/mockData';
import { hotZones, getRegionById, getRegionsForState } from '../../data/mockData';
import { getScoreColor } from '../../utils/scoreColors';
import { enrichBrazilGeoJson, getStateFromFeature } from '../../utils/mapData';
import {
  resolveRegionAtPoint,
  getNearestZone,
  buildSubRegionGeoJson,
  getStateById,
} from '../../utils/regionSelection';

interface BrazilMapProps {
  scoreMode: ScoreMode;
  onStateSelect: (state: BrazilState, region: Region | null) => void;
  selectedStateId?: string;
  selectedRegionId?: string;
}

interface GeoFeature {
  type: string;
  properties?: Record<string, unknown>;
  geometry: unknown;
}

interface GeoFeatureCollection {
  type: 'FeatureCollection';
  features: GeoFeature[];
}

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

function HotZoneMarker({
  label,
  delay,
  isSelected,
  onClick,
}: {
  label: string;
  delay: number;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`hot-zone-marker${isSelected ? ' hot-zone-marker--selected' : ''}`}
      title={label}
      onClick={e => {
        e.stopPropagation();
        onClick();
      }}
    >
      <div className="hot-zone-label">{label}</div>
      <div className="hot-zone-stem" />
      <div className="hot-zone-pin">
        <span className="hot-zone-halo" />
        <span className="hot-zone-ring" style={{ animationDelay: `${delay}s` }} />
        <span className="hot-zone-ring hot-zone-ring--secondary" style={{ animationDelay: `${delay + 0.6}s` }} />
        <span className="hot-zone-core" />
      </div>
    </button>
  );
}

export function BrazilMap({ scoreMode, onStateSelect, selectedStateId, selectedRegionId }: BrazilMapProps) {
  const [rawGeoJson, setRawGeoJson] = useState<GeoFeatureCollection | null>(null);
  const [hovered, setHovered] = useState<BrazilState | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<Region | null>(null);
  const [hoveredId, setHoveredId] = useState<string | undefined>();
  const [hoveredRegionId, setHoveredRegionId] = useState<string | undefined>();
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [cursor, setCursor] = useState('grab');

  useEffect(() => {
    fetch('/data/brazil-states.geojson')
      .then(res => res.json())
      .then(data => setRawGeoJson(data))
      .catch(console.error);
  }, []);

  const geoJson = useMemo(() => {
    if (!rawGeoJson) return null;
    return enrichBrazilGeoJson(rawGeoJson, scoreMode, selectedStateId, hoveredId);
  }, [rawGeoJson, scoreMode, selectedStateId, hoveredId]);

  const subRegionGeoJson = useMemo(
    () => buildSubRegionGeoJson(selectedRegionId, hoveredRegionId),
    [selectedRegionId, hoveredRegionId],
  );

  const selectAtPoint = useCallback((lng: number, lat: number, stateId?: string) => {
    const { region } = resolveRegionAtPoint(lng, lat, stateId);
    const state = stateId ? getStateById(stateId) : null;
    if (state && region) {
      onStateSelect(state, region);
    } else if (state) {
      onStateSelect(state, null);
    }
  }, [onStateSelect]);

  const updateHover = useCallback((lng: number, lat: number, state: BrazilState | null, point: { x: number; y: number }) => {
    setTooltipPos({ x: point.x + 14, y: point.y - 10 });
    if (state) {
      setHovered(state);
      setHoveredId(state.id);
      const { region } = resolveRegionAtPoint(lng, lat, state.id);
      setHoveredRegion(region);
      setHoveredRegionId(region?.id);
    } else {
      const zone = getNearestZone(lng, lat);
      if (zone) {
        const region = getRegionById(zone.regionId);
        const st = region?.states[0] ? getStateById(region.states[0]) : null;
        setHovered(st);
        setHoveredId(st?.id);
        setHoveredRegion(region ?? null);
        setHoveredRegionId(region?.id);
      }
    }
    setCursor('pointer');
  }, []);

  const handleMouseMove = useCallback((e: MapLayerMouseEvent) => {
    const feature = e.features?.[0];
    const lng = e.lngLat?.lng;
    const lat = e.lngLat?.lat;
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) return;

    if (feature?.properties?.regionId && feature.layer?.id === 'subregion-fill') {
      const region = getRegionById(feature.properties.regionId as string);
      const stateId = region?.states[0];
      const state = stateId ? getStateById(stateId) : null;
      updateHover(lng, lat, state, e.point);
      return;
    }

    if (feature?.properties) {
      const state = getStateFromFeature(feature.properties as Record<string, unknown>);
      if (state) {
        updateHover(lng, lat, state, e.point);
        return;
      }
    }

    setHovered(null);
    setHoveredRegion(null);
    setHoveredId(undefined);
    setHoveredRegionId(undefined);
    setCursor('grab');
  }, [updateHover]);

  const handleMouseLeave = useCallback(() => {
    setHovered(null);
    setHoveredRegion(null);
    setHoveredId(undefined);
    setHoveredRegionId(undefined);
    setCursor('grab');
  }, []);

  const handleClick = useCallback((e: MapLayerMouseEvent) => {
    const lng = e.lngLat?.lng;
    const lat = e.lngLat?.lat;
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) return;

    const subFeature = e.features?.find(f => f.layer?.id === 'subregion-fill');
    if (subFeature?.properties?.regionId) {
      const region = getRegionById(subFeature.properties.regionId as string);
      const stateId = region?.states[0];
      const state = stateId ? getStateById(stateId) : null;
      if (state && region) {
        onStateSelect(state, region);
        return;
      }
    }

    const stateFeature = e.features?.find(f => f.layer?.id === 'states-fill');
    if (stateFeature?.properties) {
      const state = getStateFromFeature(stateFeature.properties as Record<string, unknown>);
      if (state) {
        selectAtPoint(lng, lat, state.id);
      }
    }
  }, [onStateSelect, selectAtPoint]);

  const handleMarkerClick = useCallback((regionId: string) => {
    const region = getRegionById(regionId);
    if (!region) return;
    const state = getStateById(region.states[0]);
    if (state) onStateSelect(state, region);
  }, [onStateSelect]);

  if (!geoJson) {
    return (
      <div className="brazil-map-loading">
        <div className="skeleton-block" style={{ width: '100%', height: '100%', borderRadius: 8 }} />
      </div>
    );
  }

  const multiRegionHint = hovered && getRegionsForStateCount(hovered.id) > 1;

  return (
    <div className="brazil-map-container">
      <Map
        initialViewState={{
          longitude: -52,
          latitude: -14,
          zoom: 3.2,
        }}
        style={{ width: '100%', height: '100%', borderRadius: 8 }}
        mapStyle={MAP_STYLE}
        interactiveLayerIds={['subregion-fill', 'states-fill']}
        cursor={cursor}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        attributionControl={false}
        dragRotate={false}
        pitchWithRotate={false}
        maxBounds={[[-74, -34], [-32, 6]]}
      >
        <Source id="brazil-states" type="geojson" data={geoJson}>
          <Layer
            id="states-fill"
            type="fill"
            paint={{
              'fill-color': ['get', 'fillColor'] as const,
              'fill-opacity': ['get', 'fillOpacity'] as const,
            }}
          />
          <Layer
            id="states-line"
            type="line"
            paint={{
              'line-color': ['get', 'lineColor'] as const,
              'line-width': ['get', 'lineWidth'] as const,
            }}
          />
        </Source>

        <Source id="subregions" type="geojson" data={subRegionGeoJson}>
          <Layer
            id="subregion-fill"
            type="fill"
            paint={{
              'fill-color': ['get', 'fillColor'] as const,
              'fill-opacity': ['get', 'fillOpacity'] as const,
            }}
          />
          <Layer
            id="subregion-line"
            type="line"
            paint={{
              'line-color': ['get', 'lineColor'] as const,
              'line-width': ['get', 'lineWidth'] as const,
              'line-dasharray': [4, 3],
            }}
          />
        </Source>

        {hotZones.map((zone, i) => (
          <Marker key={zone.label} longitude={zone.lng} latitude={zone.lat} anchor="bottom">
            <HotZoneMarker
              label={zone.label}
              delay={i * 0.3}
              isSelected={selectedRegionId === zone.regionId}
              onClick={() => handleMarkerClick(zone.regionId)}
            />
          </Marker>
        ))}
      </Map>

      {(hovered || hoveredRegion) && (
        <div className="map-tooltip" style={{ left: tooltipPos.x, top: tooltipPos.y }}>
          {hoveredRegion && (
            <>
              <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 4, color: 'var(--cyan-accent)' }}>
                {hoveredRegion.shortName}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6 }}>
                Zona econômica · Score {hoveredRegion.score}
              </div>
            </>
          )}
          {hovered && (
            <>
              <div style={{ fontWeight: 500, fontSize: 12, marginBottom: 2 }}>{hovered.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                Score IRAR:{' '}
                <span style={{ color: getScoreColor(hovered.score) }}>
                  {hovered.score ?? 'N/A'}
                </span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                Setor: {hoveredRegion?.sector ?? hovered.sector}
              </div>
            </>
          )}
          {multiRegionHint && (
            <div style={{ fontSize: 10, color: 'var(--amber)', marginTop: 8, borderTop: '1px solid var(--border-subtle)', paddingTop: 6 }}>
              Clique na área destacada para selecionar a sub-região
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function getRegionsForStateCount(stateId: string): number {
  return getRegionsForState(stateId).length;
}
