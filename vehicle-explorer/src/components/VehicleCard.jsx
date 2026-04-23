import { useState } from 'react';

const MAKE_COLORS = {
  toyota: '#eb0a1e', ford: '#003087', chevrolet: '#d4aa00',
  bmw: '#0066cc', 'mercedes-benz': '#999999', audi: '#bb0a21',
  volkswagen: '#001e50', honda: '#cc0000', hyundai: '#002c5f',
  nissan: '#c3002f', tesla: '#e31937', porsche: '#d5001c',
  ferrari: '#ff2800', lamborghini: '#cfb000', jeep: '#00552b',
  dodge: '#aa1c2c', mazda: '#91001a', subaru: '#0047ab',
  kia: '#bb162b', lexus: '#1a1a1a',
};

function getAccent(make) {
  const key = make.toLowerCase();
  return MAKE_COLORS[key] || '#ffc832';
}

export default function VehicleCard({ model, make, index, onSelect, selected }) {
  const [hovered, setHovered] = useState(false);
  const accent = getAccent(make);

  return (
    <div
      onClick={() => onSelect({ model, make })}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: selected ? 'var(--surface2)' : hovered ? 'var(--surface)' : 'var(--bg2)',
        border: `1px solid ${selected ? accent : hovered ? 'rgba(255,200,50,0.3)' : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? `0 12px 32px rgba(0,0,0,0.4), 0 0 0 1px ${accent}22` : 'none',
        animation: `fadeInUp 0.4s ${index * 0.04}s ease both`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Color bar top */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: `linear-gradient(90deg, ${accent}, transparent)`,
        opacity: hovered || selected ? 1 : 0.4,
        transition: 'opacity 0.3s',
      }} />

      {/* Make badge */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: '0.75rem',
      }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.55rem', letterSpacing: '0.2em',
          color: accent, fontWeight: 700,
          background: `${accent}15`, padding: '3px 10px', borderRadius: 100,
          border: `1px solid ${accent}30`,
        }}>
          {make.toUpperCase()}
        </span>
        {selected && (
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: '0.5rem',
            letterSpacing: '0.15em', color: 'var(--green)',
            background: 'rgba(0,255,136,0.1)', padding: '3px 10px', borderRadius: 100,
          }}>SELECCIONADO</span>
        )}
      </div>

      {/* Model name */}
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(0.9rem, 2vw, 1.05rem)',
        fontWeight: 700, color: 'var(--text)',
        letterSpacing: '-0.01em',
        lineHeight: 1.3,
        marginBottom: '0.5rem',
      }}>
        {model.Model_Name || model}
      </h3>

      {/* Vehicle type if available */}
      {model.VehicleTypeId && (
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <span style={{
            fontSize: '0.75rem', color: 'var(--text3)',
            fontFamily: 'var(--font-display)', letterSpacing: '0.1em',
          }}>
            ID #{model.Model_Id || '—'}
          </span>
        </div>
      )}

      {/* Arrow */}
      <div style={{
        position: 'absolute', bottom: 12, right: 14,
        color: accent, fontSize: '1rem',
        opacity: hovered ? 1 : 0,
        transform: hovered ? 'translateX(0)' : 'translateX(-6px)',
        transition: 'all 0.2s',
      }}>→</div>
    </div>
  );
}
