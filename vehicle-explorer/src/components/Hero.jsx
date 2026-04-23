import { useState } from 'react';
import Car3D from './Car3D';

const COLORS = [
  { label: 'Gold',    hex: '#ffc832', accent: '#ff6b35' },
  { label: 'Rojo',   hex: '#ff3b3b', accent: '#ff6b35' },
  { label: 'Cyan',   hex: '#00d4ff', accent: '#0088cc' },
  { label: 'Verde',  hex: '#00ff88', accent: '#00cc66' },
  { label: 'Blanco', hex: '#f0f0f0', accent: '#aaaaaa' },
];

export default function Hero() {
  const [activeColor, setActiveColor] = useState(0);

  return (
    <section style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      alignItems: 'center',
      gap: '2rem',
      padding: '80px 4rem 2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '45%',
        width: 600, height: 600,
        background: `radial-gradient(circle, ${COLORS[activeColor].hex}18 0%, transparent 70%)`,
        pointerEvents: 'none',
        transition: 'background 0.6s ease',
      }} />

      {/* Grid lines decoration */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(255,200,50,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,200,50,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />

      {/* Left — Text */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '6px 14px', borderRadius: 100,
          border: '1px solid var(--border)',
          background: 'rgba(255,200,50,0.05)',
          marginBottom: '1.5rem',
          animation: 'fadeInUp 0.6s ease both',
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 6px var(--green)', animation: 'pulse 2s infinite' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--text2)' }}>
            DATOS EN TIEMPO REAL — NHTSA
          </span>
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-0.02em',
          marginBottom: '1.2rem',
          animation: 'fadeInUp 0.6s 0.1s ease both',
        }}>
          EXPLORA<br />
          <span style={{ color: COLORS[activeColor].hex, transition: 'color 0.5s ease' }}>
            EL MUNDO
          </span><br />
          AUTOMOTRIZ
        </h1>

        <p style={{
          color: 'var(--text2)', fontSize: '1rem', lineHeight: 1.7,
          maxWidth: 420, marginBottom: '2rem',
          animation: 'fadeInUp 0.6s 0.2s ease both',
          fontFamily: 'var(--font-body)',
        }}>
          Más de <strong style={{ color: 'var(--text)' }}>11,000 marcas</strong> y decenas de miles de modelos 
          con datos oficiales del gobierno de EE.UU. Filtra, busca y explora en 3D.
        </p>

        {/* Color picker */}
        <div style={{ animation: 'fadeInUp 0.6s 0.3s ease both' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--text3)', marginBottom: '0.75rem' }}>
            COLOR DEL AUTO
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {COLORS.map((c, i) => (
              <button key={i} onClick={() => setActiveColor(i)}
                title={c.label}
                style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: c.hex,
                  border: activeColor === i ? `3px solid var(--text)` : '2px solid transparent',
                  cursor: 'pointer',
                  outline: 'none',
                  boxShadow: activeColor === i ? `0 0 12px ${c.hex}88` : 'none',
                  transition: 'all 0.2s',
                  transform: activeColor === i ? 'scale(1.2)' : 'scale(1)',
                }}
              />
            ))}
          </div>
        </div>

        <div style={{
          marginTop: '2.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem',
          animation: 'fadeInUp 0.6s 0.4s ease both',
        }}>
          <a href="#explorer"
            style={{
              display: 'inline-block',
              padding: '12px 28px',
              background: COLORS[activeColor].hex,
              color: 'var(--bg)', fontFamily: 'var(--font-display)',
              fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em',
              textDecoration: 'none', borderRadius: 'var(--radius)',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = `0 8px 24px ${COLORS[activeColor].hex}44`; }}
            onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}
          >
            EXPLORAR →
          </a>
          <span style={{ color: 'var(--text3)', fontSize: '0.85rem' }}>
            Arrastra el auto para girarlo
          </span>
        </div>
      </div>

      {/* Right — 3D Car */}
      <div style={{
        position: 'relative', zIndex: 2,
        animation: 'fadeIn 1s 0.3s ease both',
      }}>
        <Car3D color={COLORS[activeColor].hex} accentColor={COLORS[activeColor].accent} height={480} />
        <p style={{
          textAlign: 'center', fontFamily: 'var(--font-display)',
          fontSize: '0.55rem', letterSpacing: '0.2em', color: 'var(--text3)',
          marginTop: '0.5rem',
        }}>
          MODELO 3D INTERACTIVO — ARRASTRA / PELLIZCA
        </p>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          section { grid-template-columns: 1fr !important; padding: 80px 1.5rem 2rem !important; }
        }
      `}</style>
    </section>
  );
}
