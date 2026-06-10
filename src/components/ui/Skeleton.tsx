export function Skeleton({ height = 20, width = '100%', style }: { height?: number | string; width?: number | string; style?: React.CSSProperties }) {
  return <div className="skeleton-block" style={{ height, width, ...style }} />;
}

export function ViewSkeleton() {
  return (
    <div className="view-skeleton-overlay">
      <Skeleton height={48} width="40%" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        <Skeleton height={100} />
        <Skeleton height={100} />
        <Skeleton height={100} />
        <Skeleton height={100} />
      </div>
      <Skeleton height={280} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Skeleton height={200} />
        <Skeleton height={200} />
      </div>
    </div>
  );
}
