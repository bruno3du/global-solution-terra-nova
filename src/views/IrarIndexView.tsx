import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { irarDimensions } from '../data/mockData';

export function IrarIndexView() {
  const calculated =
    irarDimensions.reduce((sum, d) => sum + d.score * (d.weight / 100), 0);

  return (
    <div className="view-enter">
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 6 }}>Índice IRAR</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300 }}>
          Índice de Retorno de Autonomia Regional — metodologia de avaliação territorial
        </p>
      </div>

      <Card style={{ padding: 24, marginBottom: 20, textAlign: 'center' }}>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>Fórmula do Índice</div>
        <div style={{ fontSize: 15, fontFamily: 'Inter, sans-serif', fontWeight: 400, letterSpacing: '0.02em', lineHeight: 2 }}>
          <span style={{ color: 'var(--cyan-accent)', fontWeight: 500 }}>IRAR</span>
          {' = '}
          <span style={{ color: 'var(--cyan-accent)' }}>(PE × 0.30)</span>
          {' + '}
          <span style={{ color: 'var(--blue-primary)' }}>(IL × 0.25)</span>
          {' + '}
          <span style={{ color: 'var(--green-social)' }}>(CH × 0.20)</span>
          {' + '}
          <span style={{ color: 'var(--amber)' }}>(RC × 0.15)</span>
          {' + '}
          <span style={{ color: 'var(--coral)' }}>(AR × 0.10)</span>
        </div>
        <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-tertiary)' }}>
          Score calculado MATOPIBA: <span className="kpi-number" style={{ color: 'var(--cyan-accent)' }}>{Math.round(calculated)}</span>/100
        </div>
      </Card>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {irarDimensions.map((dim, i) => {
          const diff = dim.score - dim.benchmark;
          const diffLabel = diff >= 0 ? `+${diff}` : `${diff}`;
          const colors = ['var(--cyan-accent)', 'var(--blue-primary)', 'var(--green-social)', 'var(--amber)', 'var(--coral)'];

          return (
            <Card key={dim.id} style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <span style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>Dimensão {i + 1}</span>
                    <span style={{ fontSize: 15, fontWeight: 500 }}>{dim.name}</span>
                    <Badge color={colors[i]}>{dim.weight}%</Badge>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>
                    Sub-indicadores: {dim.subIndicators.join(' · ')}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
                    Fonte: {dim.dataSource}
                  </div>
                </div>
                <div style={{ width: 200, textAlign: 'right' }}>
                  <div className="kpi-number" style={{ fontSize: 28, color: colors[i] }}>{dim.score}</div>
                  <div style={{ fontSize: 11, color: diff >= 0 ? 'var(--green-social)' : 'var(--coral)', marginTop: 4 }}>
                    vs. benchmark ZEE {diffLabel}
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 14 }}>
                <ProgressBar value={dim.score} color={colors[i]} height={6} />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
