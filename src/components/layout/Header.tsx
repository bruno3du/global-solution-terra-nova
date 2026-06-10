import { useState } from 'react';
import { Search, Bell, ChevronRight, ChevronDown } from 'lucide-react';
import type { ViewId } from '../../data/mockData';
import { VIEW_LABELS } from '../../data/mockData';

interface HeaderProps {
  activeView: ViewId;
}

export function Header({ activeView }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="app-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)', minWidth: 200 }}>
        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>TerraNova</span>
        <ChevronRight size={14} />
        <span>{VIEW_LABELS[activeView]}</span>
      </div>

      <div style={{ flex: 1, maxWidth: 420, position: 'relative' }}>
        <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
        <input
          type="text"
          placeholder="Buscar região, município ou coordenada..."
          style={{
            width: '100%',
            padding: '8px 12px 8px 36px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 8,
            color: 'var(--text-primary)',
            fontSize: 13,
            outline: 'none',
          }}
        />
      </div>

      <div className="app-header-actions">
        <div style={{ fontSize: 11, color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>
          Dados de: 07 Jun 2026, 11:43 UTC
        </div>

        <button
          style={{ position: 'relative', padding: 8, borderRadius: 8, transition: 'background 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >
          <Bell size={18} color="var(--text-secondary)" />
          <span
            style={{
              position: 'absolute',
              top: 4,
              right: 4,
              background: 'var(--coral)',
              color: '#fff',
              fontSize: 9,
              fontWeight: 500,
              padding: '1px 5px',
              borderRadius: 10,
            }}
          >
            3
          </span>
        </button>

        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 8px 4px 4px',
              borderRadius: 8,
              border: '1px solid var(--border-subtle)',
              transition: 'border-color 0.2s',
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--blue-primary), var(--cyan-accent))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              AB
            </div>
            <ChevronDown size={14} color="var(--text-secondary)" />
          </button>
          {dropdownOpen && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: 'calc(100% + 6px)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 8,
                padding: '8px 0',
                minWidth: 160,
                zIndex: 50,
                boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
              }}
            >
              {['Perfil', 'Configurações', 'Sair'].map(item => (
                <button
                  key={item}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '8px 16px',
                    fontSize: 13,
                    color: 'var(--text-secondary)',
                    textAlign: 'left',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
