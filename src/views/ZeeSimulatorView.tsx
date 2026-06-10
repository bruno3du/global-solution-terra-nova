import { useMemo, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { Card } from '../components/ui/Card';
import { Slider } from '../components/ui/Slider';
import { ToggleGroup } from '../components/ui/ToggleGroup';
import { CountUpNumber } from '../components/ui/CountUpNumber';
import { GaugeChart } from '../components/charts/GaugeChart';
import type { SimulatorConfig, AutonomyLevel, SectorPriority } from '../utils/simulatorEngine';
import { calculateSimulation, DEFAULT_SIM_CONFIG } from '../utils/simulatorEngine';
import { formatCurrencyBillions, formatMultiplier } from '../utils/formatters';
import { Download, GitCompare } from 'lucide-react';

const AUTONOMY_OPTIONS: { value: AutonomyLevel; label: string }[] = [
  { value: 'basic', label: 'Básico' },
  { value: 'intermediate', label: 'Intermediário' },
  { value: 'advanced', label: 'Avançado' },
];

const SECTOR_OPTIONS: { value: SectorPriority; label: string }[] = [
  { value: 'agro', label: 'Agronegócio' },
  { value: 'manufacturing', label: 'Manufatura' },
  { value: 'tech', label: 'Tech' },
  { value: 'mixed', label: 'Misto' },
];

export function ZeeSimulatorView() {
  const [config, setConfig] = useState<SimulatorConfig>(DEFAULT_SIM_CONFIG);
  const results = useMemo(() => calculateSimulation(config), [config]);

  const update = <K extends keyof SimulatorConfig>(key: K, value: SimulatorConfig[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="view-enter">
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 4 }}>Simulador de ZEE</h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 300 }}>
          Configure parâmetros e visualize o impacto em tempo real
        </p>
      </div>

      <div style={{ display: 'flex', gap: 16 }}>
        <Card style={{ flex: '0 0 40%', padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 20 }}>Configure sua Zona Econômica</h3>

          <Slider
            label="Área da ZEE"
            value={config.area}
            min={50}
            max={2000}
            step={10}
            unit="km²"
            onChange={v => update('area', v)}
          />
          <Slider
            label="Duração da Concessão"
            value={config.duration}
            min={5}
            max={30}
            unit="anos"
            onChange={v => update('duration', v)}
          />

          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>
              Nível de Autonomia Regulatória
            </label>
            <ToggleGroup options={AUTONOMY_OPTIONS} value={config.autonomy} onChange={v => update('autonomy', v)} />
            <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 6 }}>
              {config.autonomy === 'basic' && 'Redução de alíquotas'}
              {config.autonomy === 'intermediate' && 'Regras próprias de licenciamento'}
              {config.autonomy === 'advanced' && 'Marco legal independente'}
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'block', marginBottom: 8 }}>
              Setor Prioritário
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {SECTOR_OPTIONS.map(opt => (
                <label
                  key={opt.value}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 13,
                    color: config.sector === opt.value ? 'var(--text-primary)' : 'var(--text-secondary)',
                    cursor: 'pointer',
                    padding: '6px 8px',
                    borderRadius: 6,
                    background: config.sector === opt.value ? 'rgba(45,125,210,0.1)' : 'transparent',
                    border: config.sector === opt.value ? '1px solid var(--border-accent)' : '1px solid transparent',
                    transition: 'all 0.2s',
                  }}
                >
                  <input
                    type="radio"
                    name="sector"
                    checked={config.sector === opt.value}
                    onChange={() => update('sector', opt.value)}
                    style={{ accentColor: 'var(--blue-primary)' }}
                  />
                  {opt.label === 'Agronegócio' ? 'Agronegócio e processamento' :
                   opt.label === 'Manufatura' ? 'Manufatura e indústria' :
                   opt.label === 'Tech' ? 'Tech e serviços digitais' : 'Misto'}
                </label>
              ))}
            </div>
          </div>

          <Slider
            label="Investimento inicial em infraestrutura"
            value={config.investment}
            min={500_000_000}
            max={5_000_000_000}
            step={100_000_000}
            formatValue={v => formatCurrencyBillions(v)}
            onChange={v => update('investment', v)}
          />
        </Card>

        <div style={{ flex: '0 0 60%', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Card style={{ padding: 24 }}>
            <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 16 }}>
              Projeção para os próximos {config.duration} anos
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr) 160px', gap: 12, alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6 }}>Empregos totais</div>
                <div className="kpi-number" style={{ fontSize: 28, color: 'var(--cyan-accent)' }}>
                  <CountUpNumber value={results.totalJobs} />
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6 }}>Retorno fiscal acumulado</div>
                <div style={{ fontSize: 18, color: 'var(--blue-primary)', fontWeight: 500 }}>
                  {formatCurrencyBillions(results.fiscalReturn)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6 }}>Ponto de equilíbrio</div>
                <div className="kpi-number" style={{ fontSize: 28, color: 'var(--amber)' }}>
                  Ano <CountUpNumber value={results.breakEvenYear} format={false} />
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 6 }}>Multiplicador econômico</div>
                <div className="kpi-number" style={{ fontSize: 28, color: 'var(--green-social)' }}>
                  {formatMultiplier(results.economicMultiplier)}
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <GaugeChart value={results.viabilityScore} label="Viabilidade" />
              </div>
            </div>
          </Card>

          <Card style={{ padding: 24, flex: 1 }}>
            <h3 style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>Empregos por Ano</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={results.jobsByYear} barGap={4}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                <XAxis dataKey="year" tick={{ fill: '#8B92A5', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8B92A5', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#141E35', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, fontSize: 12 }}
                />
                <Legend wrapperStyle={{ fontSize: 12, color: '#8B92A5' }} />
                <Bar dataKey="direct" name="Empregos diretos" fill="#00D4B4" radius={[4, 4, 0, 0]} />
                <Bar dataKey="indirect" name="Empregos indiretos" fill="#2D7DD2" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card style={{ padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px',
                  background: 'var(--blue-primary)', color: '#fff', borderRadius: 8, fontSize: 13, fontWeight: 500,
                }}
                onClick={() => alert('Relatório exportado com sucesso! (simulação)')}
              >
                <Download size={16} />
                Exportar Projeção como Relatório
              </button>
              <button
                style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px',
                  background: 'transparent', color: 'var(--text-secondary)', borderRadius: 8, fontSize: 13,
                  border: '1px solid var(--border-subtle)',
                }}
                onClick={() => alert('Modo comparação ativado! (simulação)')}
              >
                <GitCompare size={16} />
                Comparar com outra configuração
              </button>
            </div>
            <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
              Projeções baseadas em backtest de 30 ZEEs históricas. Margem de variação: ±23%
            </span>
          </Card>
        </div>
      </div>
    </div>
  );
}
