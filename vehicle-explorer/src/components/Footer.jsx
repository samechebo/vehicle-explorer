export default function Footer() {
  return (
    <footer style={{
      padding: '2.5rem 4rem',
      borderTop: '1px solid var(--border)',
      background: 'var(--bg)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      flexWrap: 'wrap', gap: '1rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: 24, height: 24,
          background: 'var(--accent)',
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
        }} />
        <span style={{
          fontFamily: 'var(--font-display)', fontSize: '0.75rem',
          fontWeight: 700, letterSpacing: '0.15em',
        }}>
          VEHICLE<span style={{ color: 'var(--accent)' }}>XP</span>
        </span>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'var(--text3)', textAlign: 'center' }}>
        DATOS OFICIALES · NHTSA vPIC API · U.S. DEPARTMENT OF TRANSPORTATION
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'var(--text3)' }}>
        PARCIAL 2 · 2026
      </div>
      <style>{`
        @media (max-width: 600px) {
          footer { padding: 2rem 1.5rem !important; justify-content: center; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
