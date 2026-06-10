import { useState } from 'react';
import { BrazilMap } from '../components/charts/BrazilMap';
import { MapLegend } from '../components/charts/MapLegend';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ToggleGroup } from '../components/ui/ToggleGroup';
import type { ScoreMode, BrazilState, Region } from '../data/mockData';
import { getTopRegions, sectors, getRegionById } from '../data/mockData';
import { getScoreColor } from '../utils/scoreColors';
import { formatJobs, formatCurrencyBillions } from '../utils/formatters';

interface MapViewProps {
  onStateSelect: (state: BrazilState, region: Region | null) => void;
  selectedStateId?: string;
  selectedRegionId?: string;
}

export function MapView({ onStateSelect, selectedStateId, selectedRegionId }: MapViewProps) {
  const [sector, setSector] = useState('Todos os setores');
  const [minScore, setMinScore] = useState(0);
  const [scoreMode, setScoreMode] = useState<ScoreMode>('composite');

  const topRegions = getTopRegions(5, minScore, sector);

  const handleStateClick = (state: BrazilState) => {
    const region = state.regionId ? getRegionById(state.regionId) ?? null : null;
    onStateSelect(state, region);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 0 }}>
      <Card style={{ padding: '12px 16px', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <select
          value={sector}
          onChange={e => setSector(e.target.value)}
          style={{
            padding: '7px 12px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 8,
            color: 'var(--text-primary)',
            fontSize: 12,
          }}
        >
          {sectors.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 200 }}>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>Score mínimo:</span>
          <input
            type="range"
            min={0}
            max={100}
            value={minScore}
            onChange={e => setMinScore(Number(e.target.value))}
            style={{ flex: 1, accentColor: 'var(--blue-primary)' }}
          />
          <span style={{ fontSize: 12, color: 'var(--cyan-accent)', minWidth: 28 }}>{minScore}</span>
        </div>
        <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Período: 2024–2034</span>
        <ToggleGroup
          options={[
            { value: 'economic' as ScoreMode, label: 'Score Econômico' },
            { value: 'social' as ScoreMode, label: 'Score Social' },
            { value: 'composite' as ScoreMode, label: 'Score Composto' },
          ]}
          value={scoreMode}
          onChange={setScoreMode}
          size="sm"
        />
      </Card>

      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0 }}>
        <Card style={{ flex: '0 0 65%', padding: 16, display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, minHeight: 360 }}>
            <BrazilMap
              scoreMode={scoreMode}
              onStateSelect={handleStateClick}
              selectedStateId={selectedStateId}
              selectedRegionId={selectedRegionId}
            />
          </div>
          <MapLegend />
        </Card>

        <div style={{ flex: '0 0 35%', display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto' }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 4 }}>
            Top 5 Regiões por Score
          </div>
          {topRegions.map((region, i) => (
            <Card
              key={region.id}
              hoverable
              style={{ padding: 14, cursor: 'pointer', transition: 'border-color 0.2s' }}
              onClick={() => {
                const state = { id: region.states[0], regionId: region.id } as BrazilState;
                onStateSelect(state, region);
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 2 }}>#{i + 1}</div>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{region.shortName}</div>
                </div>
                <span className="kpi-number" style={{ fontSize: 28, color: getScoreColor(region.score), lineHeight: 1 }}>
                  {region.score}
                </span>
              </div>
              <Badge color={getScoreColor(region.score)}>{region.sector}</Badge>
              <div style={{ marginTop: 10 }}>
                <ProgressBar value={region.score} color={getScoreColor(region.score)} />
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 10, fontSize: 11, color: 'var(--text-secondary)' }}>
                <span>👥 {formatJobs(region.jobs)} empregos</span>
                <span>💰 {formatCurrencyBillions(region.fiscalReturn)}</span>
                <span>🌿 risco {region.climateRisk}/100</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
