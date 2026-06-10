export function MapLegend() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0' }}>
      <span style={{ fontSize: 11, color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>Baixo potencial</span>
      <div
        style={{
          flex: 1,
          height: 8,
          borderRadius: 4,
          background: 'linear-gradient(to right, #1a2235, #F5A623, #2D7DD2, #00D4B4)',
        }}
      />
      <span style={{ fontSize: 11, color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>Alto potencial</span>
      <div style={{ display: 'flex', gap: 8, marginLeft: 8 }}>
        {[0, 25, 50, 75, 100].map(n => (
          <span key={n} style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>{n}</span>
        ))}
      </div>
    </div>
  );
}
