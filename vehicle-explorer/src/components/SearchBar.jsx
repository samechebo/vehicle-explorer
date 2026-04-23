import { useState } from 'react';
import { POPULAR_MAKES, YEARS } from '../utils/api';

export default function SearchBar({ onSearch, loading }) {
  const [make, setMake] = useState('');
  const [year, setYear] = useState('');
  const [inputVal, setInputVal] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ make: inputVal || make, year });
  };

  const handlePopular = (m) => {
    setMake(m);
    setInputVal(m);
    onSearch({ make: m, year });
  };

  const inputStyle = {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    color: 'var(--text)',
    padding: '12px 16px',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    width: '100%',
  };

  const labelStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: '0.55rem',
    letterSpacing: '0.2em',
    color: 'var(--text3)',
    marginBottom: '6px',
    display: 'block',
  };

  return (
    <div style={{
      background: 'var(--bg2)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '2rem',
      marginBottom: '2rem',
    }}>
      <form onSubmit={handleSubmit}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto auto',
          gap: '1rem',
          alignItems: 'end',
        }}>
          {/* Make input */}
          <div>
            <label style={labelStyle}>MARCA / FABRICANTE</label>
            <input
              style={inputStyle}
              placeholder="Ej: Toyota, BMW, Ferrari..."
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = 'var(--glow)'; }}
              onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}
            />
          </div>

          {/* Year select */}
          <div style={{ minWidth: 130 }}>
            <label style={labelStyle}>AÑO (OPCIONAL)</label>
            <select
              style={{ ...inputStyle, cursor: 'pointer' }}
              value={year}
              onChange={e => setYear(e.target.value)}
              onFocus={e => { e.target.style.borderColor = 'var(--accent)'; }}
              onBlur={e => { e.target.style.borderColor = 'var(--border)'; }}
            >
              <option value="">Todos los años</option>
              {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          {/* Submit */}
          <button type="submit" disabled={loading}
            style={{
              background: loading ? 'var(--surface2)' : 'var(--accent)',
              color: loading ? 'var(--text3)' : 'var(--bg)',
              border: 'none', borderRadius: 'var(--radius)',
              padding: '12px 24px',
              fontFamily: 'var(--font-display)',
              fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}
          >
            {loading ? (
              <>
                <span style={{ width: 14, height: 14, border: '2px solid var(--text3)', borderTopColor: 'transparent', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />
                BUSCANDO
              </>
            ) : 'BUSCAR →'}
          </button>
        </div>
      </form>

      {/* Popular makes */}
      <div style={{ marginTop: '1.5rem' }}>
        <p style={{ ...labelStyle, marginBottom: '0.75rem' }}>MARCAS POPULARES</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {POPULAR_MAKES.map(m => (
            <button key={m} onClick={() => handlePopular(m)}
              style={{
                background: inputVal === m ? 'var(--accent)' : 'var(--surface)',
                color: inputVal === m ? 'var(--bg)' : 'var(--text2)',
                border: '1px solid var(--border)',
                borderRadius: 100,
                padding: '5px 14px',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { if (inputVal !== m) { e.target.style.borderColor = 'var(--accent)'; e.target.style.color = 'var(--accent)'; } }}
              onMouseLeave={e => { if (inputVal !== m) { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text2)'; } }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 600px) {
          form > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
