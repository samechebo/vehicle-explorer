export default function StatsBar() {
  const stats = [
    { value: '11,000+', label: 'FABRICANTES', sub: 'en la base de datos' },
    { value: '100%', label: 'GRATUITO', sub: 'sin API key requerida' },
    { value: 'NHTSA', label: 'FUENTE OFICIAL', sub: 'U.S. Department of Transportation' },
    { value: '35', label: 'AÑOS DE DATOS', sub: 'desde 1990 hasta 2024' },
  ];

  return (
    <section style={{
      padding: '3rem 4rem',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg2)',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '2rem',
        maxWidth: 1200, margin: '0 auto',
      }}>
        {stats.map(({ value, label, sub }, i) => (
          <div key={i} style={{
            textAlign: 'center',
            animation: `fadeInUp 0.5s ${i * 0.1}s ease both`,
          }}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem', fontWeight: 900,
              color: 'var(--accent)',
              marginBottom: '4px',
            }}>{value}</div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.6rem', letterSpacing: '0.2em',
              color: 'var(--text)', marginBottom: '4px',
            }}>{label}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text3)' }}>{sub}</div>
          </div>
        ))}
      </div>
      <style>{`
        @media (max-width: 768px) {
          section { padding: 2rem 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}
