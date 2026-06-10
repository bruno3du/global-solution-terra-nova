const PARTICLES = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
}));

export function ParticlesBackground() {
  return (
    <div className="particles-bg" aria-hidden>
      {PARTICLES.map(p => (
        <span key={p.id} style={{ left: p.left, top: p.top }} />
      ))}
    </div>
  );
}
