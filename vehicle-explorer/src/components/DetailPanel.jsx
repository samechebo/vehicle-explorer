

const MAKE_COLORS = {
  toyota: '#eb0a1e', ford: '#003087', chevrolet: '#d4aa00',
  bmw: '#0066cc', 'mercedes-benz': '#cccccc', audi: '#bb0a21',
  volkswagen: '#001e50', honda: '#cc0000', hyundai: '#002c5f',
  nissan: '#c3002f', tesla: '#e31937', porsche: '#d5001c',
  ferrari: '#ff2800', lamborghini: '#cfb000', jeep: '#00552b',
  dodge: '#aa1c2c', mazda: '#91001a', subaru: '#0047ab',
  kia: '#bb162b', lexus: '#ccaa00',
};
function getAccent(make) {
  return MAKE_COLORS[(make || '').toLowerCase()] || '#ffc832';
}

export default function DetailPanel({ vehicle, onClose }) {
  if (!vehicle) return null;
  const { model, make } = vehicle;
  const accent = getAccent(make);
  const modelName = model.Model_Name || model;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(12px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem',
      animation: 'fadeIn 0.25s ease',
    }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--bg2)',
          border: `1px solid ${accent}44`,
          borderRadius: 'var(--radius-lg)',
          width: '100%', maxWidth: 800,
          maxHeight: '90vh', overflowY: 'auto',
          animation: 'fadeInUp 0.3s ease',
          boxShadow: `0 32px 80px rgba(0,0,0,0.8), 0 0 0 1px ${accent}22`,
        }}
      >
        {/* Header bar */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: `linear-gradient(90deg, ${accent}10, transparent)`,
        }}>
          <div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.2em', color: accent, marginBottom: '4px' }}>
              DETALLES DEL VEHÍCULO
            </p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 900, color: 'var(--text)' }}>
              {make.toUpperCase()} {modelName}
            </h2>
          </div>
          <button onClick={onClose} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            color: 'var(--text2)', borderRadius: 8, width: 36, height: 36,
            cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.target.style.borderColor = 'var(--red)'; e.target.style.color = 'var(--red)'; }}
            onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text2)'; }}
          >✕</button>
        </div>

        <div style={{ padding: '1.5rem' }}>
          {/* 3D car */}
          

          {/* Info */}
          <div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'var(--text3)', marginBottom: '1rem' }}>
              ESPECIFICACIONES
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'MARCA', value: make },
                { label: 'MODELO', value: modelName },
                { label: 'FUENTE', value: 'NHTSA — U.S. DOT' },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '10px 14px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'var(--text3)' }}>
                    {label}
                  </span>
                  <span style={{ color: 'var(--text)', fontSize: '0.9rem', fontWeight: 600 }}>
                    {String(value)}
                  </span>
                </div>
              ))}
            </div>

            {/* Color band */}
            <div style={{
              marginTop: '1.25rem', padding: '12px 14px',
              background: `${accent}10`,
              border: `1px solid ${accent}30`,
              borderRadius: 'var(--radius)',
              display: 'flex', alignItems: 'center', gap: '12px',
            }}>
              <div style={{ width: 20, height: 20, borderRadius: '50%', background: accent, flexShrink: 0 }} />
              <div>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.5rem', letterSpacing: '0.15em', color: accent, marginBottom: 2 }}>
                  COLOR DE MARCA
                </p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', color: 'var(--text)' }}>
                  {accent.toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Responsive */}
        <style>{`
          @media (max-width: 600px) {
            div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </div>
  );
}
