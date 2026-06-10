import { Map, BarChart3, Calculator, Users, Settings2 } from 'lucide-react';
import type { ViewId, Region } from '../../data/mockData';
import { ScoreCircle } from '../ui/ScoreCircle';
import { SatelliteCounter } from '../ui/SatelliteCounter';

interface SidebarProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
  activeRegion: Region;
}

const NAV_ITEMS: { id: ViewId; label: string; icon: React.ReactNode }[] = [
  { id: 'map', label: 'Mapa Inteligente', icon: <Map size={16} /> },
  { id: 'region', label: 'Análise de Região', icon: <BarChart3 size={16} /> },
  { id: 'irar', label: 'Índice IRAR', icon: <Calculator size={16} /> },
  { id: 'social', label: 'Impacto Social', icon: <Users size={16} /> },
  { id: 'simulator', label: 'Simulador ZEE', icon: <Settings2 size={16} /> },
];

export function Sidebar({ activeView, onNavigate, activeRegion }: SidebarProps) {
  return (
    <aside className="app-sidebar">
      <div style={{ padding: '20px 16px 16px' }}>
        <div style={{ fontFamily: 'Orbitron, sans-serif', lineHeight: 1.2 }}>
          <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--cyan-accent)' }}>TERRA</div>
          <div style={{ fontSize: 18, fontWeight: 300, color: 'var(--text-primary)' }}>NOVA</div>
        </div>
        <div style={{ height: 1, background: 'var(--border-subtle)', margin: '10px 0 6px' }} />
        <div style={{ fontSize: 10, letterSpacing: '0.3em', color: 'var(--text-secondary)', fontWeight: 400 }}>
          ZONES AI
        </div>
      </div>

      <nav style={{ flex: 1, padding: '8px 10px' }}>
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              width: '100%',
              padding: '10px 12px',
              borderRadius: 8,
              marginBottom: 2,
              fontSize: 13,
              fontWeight: activeView === item.id ? 500 : 400,
              color: activeView === item.id ? 'var(--text-primary)' : 'var(--text-secondary)',
              background: activeView === item.id ? 'rgba(45,125,210,0.12)' : 'transparent',
              border: activeView === item.id ? '1px solid var(--border-accent)' : '1px solid transparent',
              transition: 'all 0.2s',
              textAlign: 'left',
            }}
          >
            <span style={{ color: activeView === item.id ? 'var(--blue-primary)' : 'var(--text-tertiary)', flexShrink: 0 }}>
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </nav>

      <div style={{ padding: '0 12px' }}>
        <div style={{ height: 1, background: 'var(--border-subtle)', margin: '8px 0 12px' }} />
        <div
          className="card-scanlines"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 8,
            padding: 12,
          }}
        >
          <div style={{ fontSize: 10, color: 'var(--text-tertiary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Região ativa
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ScoreCircle score={activeRegion.score} size={48} />
            <div>
              <div style={{ fontWeight: 500, fontSize: 14 }}>{activeRegion.shortName}</div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>Última análise: há 2 horas</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 16px 20px', marginTop: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span
            className="pulse-dot"
            style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green-social)', display: 'inline-block' }}
          />
          <span style={{ fontSize: 12, color: 'var(--green-social)', fontWeight: 500 }}>Dados satelitais: LIVE</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 4 }}>
          <SatelliteCounter target={47} />
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 2 }}>Próxima atualização: 14:32</div>
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>Cobertura: 100% território BR</div>
      </div>
    </aside>
  );
}
