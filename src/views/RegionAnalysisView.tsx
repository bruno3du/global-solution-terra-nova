import { Users, TrendingUp, Landmark, Leaf, FileText, Satellite } from 'lucide-react';
import {
  Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, ComposedChart,
} from 'recharts';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ScoreCircle } from '../components/ui/ScoreCircle';
import { RadarChart } from '../components/charts/RadarChart';
import { DonutChart } from '../components/charts/DonutChart';
import type { Region } from '../data/mockData';
import { radarData, pibTimeSeries, landUseData } from '../data/mockData';
import { getStatusBadge } from '../utils/scoreColors';
import { formatNumber, formatCurrencyBillions } from '../utils/formatters';

interface RegionAnalysisViewProps {
  region: Region;
}

export function RegionAnalysisView({ region }: RegionAnalysisViewProps) {
  const status = getStatusBadge(region.score);

  const kpis = [
    { label: 'Empregos Projetados', value: formatNumber(region.jobs), sub: 'em 10 anos', icon: Users, color: 'var(--cyan-accent)' },
    { label: 'Crescimento PIB Regional', value: '+340%', sub: 'projeção 2034', icon: TrendingUp, color: 'var(--blue-primary)' },
    { label: 'Retorno Fiscal Estimado', value: formatCurrencyBillions(region.fiscalReturn), sub: 'acumulado', icon: Landmark, color: 'var(--amber)' },
    { label: 'Índice de Risco Climático', value: `${region.climateRisk}/100`, sub: 'baixo', icon: Leaf, color: 'var(--green-social)' },
  ];

  return (
    <div className="view-enter">
      <Card style={{ padding: 24, marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 24, fontWeight: 500, marginBottom: 6 }}>{region.name}</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300 }}>{region.subtitle}</p>
        </div>
        <ScoreCircle score={region.score} size={100} />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
          <Badge color={status.color}>{status.label}</Badge>
          <button
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 18px',
              background: 'var(--blue-primary)',
              color: '#fff',
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 500,
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            <FileText size={16} />
            Gerar Relatório Completo
          </button>
        </div>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
        {kpis.map(kpi => (
          <Card key={kpi.label} style={{ padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <kpi.icon size={16} color={kpi.color} />
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{kpi.label}</span>
            </div>
            <div className="kpi-number" style={{ fontSize: 22, color: kpi.color, marginBottom: 4 }}>{kpi.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{kpi.sub}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 16, marginBottom: 16 }}>
        <Card style={{ padding: 20 }}>
          <h3 style={{ fontSize: 14, fontWeight: 500, marginBottom: 16 }}>Análise Setorial</h3>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <RadarChart axes={radarData.axes} region={radarData.region} benchmark={radarData.benchmark} />
          </div>
        </Card>

        <Card style={{ padding: 20 }}>
          <h3 style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>Série Temporal — PIB Regional</h3>
          <p style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 12 }}>Projeção 2024–2034 em R$ bilhões</p>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={pibTimeSeries}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <XAxis dataKey="year" tick={{ fill: '#8B92A5', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8B92A5', fontSize: 11 }} axisLine={false} tickLine={false} unit=" bi" />
              <Tooltip
                contentStyle={{ background: '#141E35', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, fontSize: 12 }}
                labelStyle={{ color: '#E8EAF0' }}
              />
              <Area type="monotone" dataKey="agressivo" stroke="none" fill="rgba(0,212,180,0.08)" />
              <Area type="monotone" dataKey="conservador" stroke="none" fill="rgba(45,125,210,0.06)" />
              <Line type="monotone" dataKey="semZee" stroke="#4A5170" strokeWidth={2} dot={false} name="Sem ZEE" />
              <Line type="monotone" dataKey="conservador" stroke="#2D7DD2" strokeWidth={2} dot={false} name="Com ZEE conservador" />
              <Line type="monotone" dataKey="agressivo" stroke="#00D4B4" strokeWidth={2} dot={false} name="Com ZEE agressivo" />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: 11 }}>
            <span style={{ color: '#4A5170' }}>— Sem ZEE</span>
            <span style={{ color: '#2D7DD2' }}>— Com ZEE conservador</span>
            <span style={{ color: '#00D4B4' }}>— Com ZEE agressivo</span>
          </div>
        </Card>
      </div>

      <div>
        <h3 style={{ fontSize: 14, fontWeight: 500, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Satellite size={16} color="var(--cyan-accent)" />
          Dados Satelitais
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          <Card style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>Uso do Solo</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <DonutChart data={landUseData} />
              <div style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>
                {landUseData.map(d => (
                  <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 3 }}>
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: d.color, display: 'inline-block' }} />
                    {d.label} {d.value}%
                  </div>
                ))}
              </div>
            </div>
          </Card>
          <Card style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>Densidade de Infraestrutura</div>
            <div className="kpi-number" style={{ fontSize: 32, color: 'var(--blue-primary)' }}>68</div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>/100 score composto</div>
          </Card>
          <Card style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>Conectividade Logística</div>
            <div className="kpi-number" style={{ fontSize: 32, color: 'var(--cyan-accent)' }}>3</div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>rotas principais identificadas</div>
          </Card>
          <Card style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>Recursos Hídricos</div>
            <div style={{ fontSize: 13, color: 'var(--green-social)', fontWeight: 500, marginTop: 8 }}>
              Adequado para expansão industrial
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 6 }}>Capacidade hídrica sustentável confirmada</div>
          </Card>
        </div>
      </div>
    </div>
  );
}
