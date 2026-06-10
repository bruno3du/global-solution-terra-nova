import { Users, TrendingDown, Heart, Home, Scale, Building2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { socialMetrics, inactionComparison, socialTimeline, referenceCases } from '../data/mockData';
import { formatCurrencyBillions } from '../utils/formatters';

const METRIC_ICONS: Record<string, React.ReactNode> = {
  users: <Users size={18} />,
  trending: <TrendingDown size={18} />,
  heart: <Heart size={18} />,
  home: <Home size={18} />,
  scale: <Scale size={18} />,
};

export function SocialImpactView() {
  return (
    <div className="view-enter">
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 4 }}>Impacto Social</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300 }}>
          Projeção de transformação social da ZEE MATOPIBA em 10 anos
        </p>
      </div>

      <Card style={{ padding: 0, marginBottom: 20, overflow: 'hidden' }}>
        <div style={{ fontSize: 13, fontWeight: 500, padding: '16px 24px', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-secondary)' }}>
          O Contrato com a Sociedade
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1px 1fr' }}>
          <div style={{ padding: 28, background: 'rgba(45,125,210,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Building2 size={20} color="var(--blue-primary)" />
              <span style={{ fontSize: 16, fontWeight: 500, color: 'var(--blue-primary)' }}>Para o Estado</span>
            </div>
            <div className="kpi-number" style={{ fontSize: 36, color: 'var(--blue-primary)', marginBottom: 8 }}>
              {formatCurrencyBillions(4_200_000_000)}
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.6 }}>
              Retorno fiscal acumulado em 10 anos. Arrecadação projetada supera investimento inicial no ano 7.
            </p>
          </div>
          <div style={{ background: 'var(--border-subtle)' }} />
          <div style={{ padding: 28, background: 'rgba(76,175,80,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Users size={20} color="var(--green-social)" />
              <span style={{ fontSize: 16, fontWeight: 500, color: 'var(--green-social)' }}>Para a Sociedade</span>
            </div>
            <div className="kpi-number" style={{ fontSize: 36, color: 'var(--green-social)', marginBottom: 8 }}>
              127.400
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.6 }}>
              Empregos totais gerados. IDH regional sobe de 0.612 para 0.701. Êxodo rural reduzido em 34%.
            </p>
          </div>
        </div>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
        {socialMetrics.map(metric => (
          <Card key={metric.label} style={{ padding: 20 }}>
            <div style={{ color: 'var(--text-tertiary)', marginBottom: 10 }}>
              {METRIC_ICONS[metric.icon]}
            </div>
            <div className="kpi-number" style={{ fontSize: 26, color: 'var(--text-primary)', marginBottom: 6 }}>
              {metric.value}
            </div>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>{metric.label}</div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{metric.detail}</div>
          </Card>
        ))}
      </div>

      <Card style={{ padding: 24, marginBottom: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 16, color: 'var(--coral)' }}>
          Custo da Inação
        </h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
              <th style={{ textAlign: 'left', padding: '10px 12px', color: 'var(--text-tertiary)', fontWeight: 400 }}>Métrica</th>
              <th style={{ textAlign: 'right', padding: '10px 12px', color: 'var(--coral)', fontWeight: 500 }}>Sem ZEE (10 anos)</th>
              <th style={{ textAlign: 'right', padding: '10px 12px', color: 'var(--green-social)', fontWeight: 500 }}>Com ZEE (10 anos)</th>
            </tr>
          </thead>
          <tbody>
            {inactionComparison.map(row => (
              <tr key={row.metric} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>{row.metric}</td>
                <td style={{ padding: '12px', textAlign: 'right', color: 'var(--coral)' }}>{row.semZee}</td>
                <td style={{ padding: '12px', textAlign: 'right', color: 'var(--green-social)' }}>{row.comZee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card style={{ padding: 24, marginBottom: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 24 }}>Linha do Tempo Social</h3>
        <div style={{ display: 'flex', position: 'relative' }}>
          <div style={{ position: 'absolute', top: 20, left: 0, right: 0, height: 2, background: 'var(--border-subtle)' }} />
          {socialTimeline.map((item, i) => (
            <div key={item.period} style={{ flex: 1, textAlign: 'center', position: 'relative', padding: '0 8px' }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: i === socialTimeline.length - 1 ? 'var(--cyan-accent)' : 'var(--blue-primary)',
                  margin: '14px auto 16px',
                  position: 'relative',
                  zIndex: 1,
                  boxShadow: `0 0 12px ${i === socialTimeline.length - 1 ? 'rgba(0,212,180,0.5)' : 'rgba(45,125,210,0.4)'}`,
                }}
              />
              <div style={{ fontSize: 11, color: 'var(--cyan-accent)', fontWeight: 500, marginBottom: 6 }}>{item.period}</div>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>{item.title}</div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)', lineHeight: 1.5 }}>{item.description}</div>
            </div>
          ))}
        </div>
      </Card>

      <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 12 }}>Casos de Referência</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {referenceCases.map(ref => (
          <Card key={ref.title} style={{ padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 14 }}>{ref.title}</div>
            {ref.comparison.map(c => (
              <div key={c.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6, color: 'var(--text-secondary)' }}>
                <span>{c.label}</span>
                <span style={{ color: 'var(--text-primary)' }}>{c.before}{c.after !== '—' ? ` → ${c.after}` : ''}</span>
              </div>
            ))}
            <p style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 12, lineHeight: 1.5, fontStyle: 'italic' }}>
              {ref.insight}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
