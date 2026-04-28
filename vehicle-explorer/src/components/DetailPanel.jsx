import { useState, useEffect } from 'react';
import { getSafetyRatings, getRecalls, YEARS } from '../utils/api';

const MAKE_COLORS = {
  toyota: '#eb0a1e', ford: '#003087', chevrolet: '#d4aa00',
  bmw: '#0066cc', 'mercedes-benz': '#999999', audi: '#bb0a21',
  volkswagen: '#001e50', honda: '#cc0000', hyundai: '#002c5f',
  nissan: '#c3002f', tesla: '#e31937', porsche: '#d5001c',
  ferrari: '#ff2800', lamborghini: '#cfb000', jeep: '#00552b',
  dodge: '#aa1c2c', mazda: '#91001a', subaru: '#0047ab',
  kia: '#bb162b', lexus: '#ccaa00',
};

function getAccent(make) {
  return MAKE_COLORS[(make || '').toLowerCase()] || '#ffc832';
}

function StarRating({ value, max = 5 }) {

  return (
    <div style={{ display: 'flex', gap: 3 }}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} style={{
          fontSize: '1.1rem',
          color: i < value ? '#ffc832' : 'var(--surface2)',
          filter: i < value ? 'drop-shadow(0 0 4px #ffc83288)' : 'none',
        }}>★</span>
      ))}
      <span style={{ marginLeft: 6, color: 'var(--text2)', fontSize: '0.85rem' }}>
        {value}/{max}
      </span>
    </div>
  );
}

export default function DetailPanel({ vehicle, onClose }) {
  const [selectedYear, setSelectedYear] = useState(2023);
  const [ratings, setRatings]           = useState([]);
  const [recalls, setRecalls]           = useState([]);
  const [loadingRatings, setLoadingRatings] = useState(false);
  const [loadingRecalls, setLoadingRecalls] = useState(false);
  const [tab, setTab] = useState('info');

  const make      = vehicle?.make || '';
  const model     = vehicle?.model || {};
  const accent    = getAccent(make);
  const modelName = model?.Model_Name || model || '';

  useEffect(() => {
    if (!vehicle) return;
    if (tab === 'ratings') fetchRatings();
    if (tab === 'recalls') fetchRecalls();
  }, [tab, selectedYear, vehicle]);

  if (!vehicle) return null;

  async function fetchRatings() {
    setLoadingRatings(true);
    try {
      const data = await getSafetyRatings(make, modelName, selectedYear);
      setRatings(data);
    } catch { setRatings([]); }
    finally { setLoadingRatings(false); }
  }

  async function fetchRecalls() {
    setLoadingRecalls(true);
    try {
      const data = await getRecalls(make, modelName, selectedYear);
      setRecalls(data);
    } catch { setRecalls([]); }
    finally { setLoadingRecalls(false); }
  }

  const tabStyle = (t) => ({
    padding: '10px 20px',
    background: tab === t ? accent : 'transparent',
    color: tab === t ? 'var(--bg)' : 'var(--text2)',
    border: 'none', cursor: 'pointer',
    fontFamily: 'var(--font-display)', fontSize: '0.6rem',
    letterSpacing: '0.15em', transition: 'all 0.2s',
    borderBottom: tab === t ? 'none' : '1px solid var(--border)',
  });

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem', animation: 'fadeIn 0.25s ease',
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--bg2)',
        border: `1px solid ${accent}44`,
        borderRadius: 'var(--radius-lg)',
        width: '100%', maxWidth: 640,
        maxHeight: '90vh', overflowY: 'auto',
        animation: 'fadeInUp 0.3s ease',
        boxShadow: `0 32px 80px rgba(0,0,0,0.8)`,
      }}>

        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: `linear-gradient(90deg, ${accent}15, transparent)`,
        }}>
          <div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.2em', color: accent, marginBottom: 4 }}>
              DETALLES DEL VEHÍCULO
            </p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 900 }}>
              {make.toUpperCase()} {modelName}
            </h2>
          </div>
          <button onClick={onClose} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            color: 'var(--text2)', borderRadius: 8, width: 36, height: 36,
            cursor: 'pointer', fontSize: '1rem',
          }}>✕</button>
        </div>

        {/* Year selector */}
        <div style={{
          padding: '1rem 1.5rem',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: '1rem',
          background: 'var(--bg3)',
        }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'var(--text3)' }}>
            AÑO DEL MODELO
          </span>
          <select
            value={selectedYear}
            onChange={e => { setSelectedYear(Number(e.target.value)); setRatings([]); setRecalls([]); }}
            style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              color: 'var(--text)', padding: '6px 12px', borderRadius: 6,
              fontFamily: 'var(--font-body)', fontSize: '0.9rem', cursor: 'pointer',
            }}
          >
            {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: '0.6rem',
            letterSpacing: '0.1em', color: accent,
            background: `${accent}15`, padding: '4px 12px', borderRadius: 100,
          }}>{selectedYear}</span>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
          <button style={tabStyle('info')} onClick={() => setTab('info')}>INFORMACIÓN</button>
          <button style={tabStyle('ratings')} onClick={() => setTab('ratings')}>⭐ SEGURIDAD</button>
          <button style={tabStyle('recalls')} onClick={() => setTab('recalls')}>⚠ RECALLS</button>
        </div>

        <div style={{ padding: '1.5rem' }}>

          {/* TAB: INFO */}
          {tab === 'info' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'MARCA',   value: make },
                { label: 'MODELO',  value: modelName },
                { label: 'AÑO',     value: selectedYear },
                { label: 'FUENTE',  value: 'NHTSA — U.S. DOT' },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '10px 14px',
                  background: 'var(--surface)', border: '1px solid var(--border)',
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
              {/* Color de marca */}
              <div style={{
                marginTop: 4, padding: '12px 14px',
                background: `${accent}10`, border: `1px solid ${accent}30`,
                borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: accent }} />
                <div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.5rem', letterSpacing: '0.15em', color: accent, marginBottom: 2 }}>
                    COLOR DE MARCA
                  </p>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem' }}>{accent.toUpperCase()}</p>
                </div>
              </div>
              <p style={{ color: 'var(--text3)', fontSize: '0.8rem', marginTop: 8, textAlign: 'center' }}>
                Selecciona el tab "Seguridad" o "Recalls" para ver datos del año {selectedYear}
              </p>
            </div>
          )}

          {/* TAB: SAFETY RATINGS */}
          {tab === 'ratings' && (
            <div>
              {loadingRatings ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text2)' }}>
                  <div style={{ width: 32, height: 32, border: '2px solid var(--border)', borderTopColor: accent, borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
                  Consultando NHTSA Safety Ratings...
                </div>
              ) : ratings.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text3)' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔍</div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.15em' }}>
                    SIN DATOS DE SEGURIDAD
                  </p>
                  <p style={{ fontSize: '0.82rem', marginTop: 8 }}>
                    No hay crash tests registrados para {make} {modelName} {selectedYear}.<br />
                    Prueba con otro año.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.2em', color: 'var(--text3)', marginBottom: 4 }}>
                    VARIANTES PROBADAS EN CRASH TEST — {selectedYear}
                  </p>
                  {ratings.map((r, i) => (
                    <div key={i} style={{
                      padding: '14px', background: 'var(--surface)',
                      border: '1px solid var(--border)', borderRadius: 'var(--radius)',
                    }}>
                      <p style={{ fontWeight: 600, marginBottom: 8, fontSize: '0.9rem' }}>
                        {r.VehicleDescription || `Variante ${i + 1}`}
                      </p>
                      {r.OverallRating && r.OverallRating !== 'Not Rated' && (
                        <div style={{ marginBottom: 6 }}>
                          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.5rem', color: 'var(--text3)', letterSpacing: '0.15em', marginBottom: 4 }}>
                            CALIFICACIÓN GENERAL
                          </p>
                          <StarRating value={Number(r.OverallRating)} />
                        </div>
                      )}
                      {r.OverallFrontCrashRating && r.OverallFrontCrashRating !== 'Not Rated' && (
                        <div style={{ marginTop: 6 }}>
                          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.5rem', color: 'var(--text3)', letterSpacing: '0.15em', marginBottom: 4 }}>
                            CHOQUE FRONTAL
                          </p>
                          <StarRating value={Number(r.OverallFrontCrashRating)} />
                        </div>
                      )}
                      {r.OverallSideCrashRating && r.OverallSideCrashRating !== 'Not Rated' && (
                        <div style={{ marginTop: 6 }}>
                          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.5rem', color: 'var(--text3)', letterSpacing: '0.15em', marginBottom: 4 }}>
                            CHOQUE LATERAL
                          </p>
                          <StarRating value={Number(r.OverallSideCrashRating)} />
                        </div>
                      )}
                      {r.RolloverRating && r.RolloverRating !== 'Not Rated' && (
                        <div style={{ marginTop: 6 }}>
                          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.5rem', color: 'var(--text3)', letterSpacing: '0.15em', marginBottom: 4 }}>
                            RIESGO DE VOLCAMIENTO
                          </p>
                          <StarRating value={Number(r.RolloverRating)} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: RECALLS */}
          {tab === 'recalls' && (
            <div>
              {loadingRecalls ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text2)' }}>
                  <div style={{ width: 32, height: 32, border: '2px solid var(--border)', borderTopColor: accent, borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
                  Consultando recalls de NHTSA...
                </div>
              ) : recalls.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text3)' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.15em' }}>
                    SIN RECALLS REGISTRADOS
                  </p>
                  <p style={{ fontSize: '0.82rem', marginTop: 8 }}>
                    No hay retiros del mercado para {make} {modelName} {selectedYear}.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4,
                    padding: '8px 12px', background: 'rgba(255,59,59,0.1)',
                    border: '1px solid rgba(255,59,59,0.2)', borderRadius: 6,
                  }}>
                    <span style={{ color: 'var(--red)', fontSize: '1rem' }}>⚠</span>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'var(--red)' }}>
                      {recalls.length} RECALL{recalls.length > 1 ? 'S' : ''} ENCONTRADO{recalls.length > 1 ? 'S' : ''} — {selectedYear}
                    </span>
                  </div>
                  {recalls.map((r, i) => (
                    <div key={i} style={{
                      padding: '14px', background: 'var(--surface)',
                      border: '1px solid rgba(255,59,59,0.2)', borderRadius: 'var(--radius)',
                    }}>
                      <p style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 6, color: 'var(--text)' }}>
                        {r.Component || 'Componente no especificado'}
                      </p>
                      {r.Summary && (
                        <p style={{ fontSize: '0.82rem', color: 'var(--text2)', lineHeight: 1.5, marginBottom: 6 }}>
                          {r.Summary.slice(0, 200)}{r.Summary.length > 200 ? '...' : ''}
                        </p>
                      )}
                      {r.Consequence && (
                        <p style={{ fontSize: '0.78rem', color: 'var(--red)', marginTop: 4 }}>
                          ⚠ {r.Consequence.slice(0, 150)}{r.Consequence.length > 150 ? '...' : ''}
                        </p>
                      )}
                      {r.NHTSACampaignNumber && (
                        <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.5rem', color: 'var(--text3)', marginTop: 8, letterSpacing: '0.1em' }}>
                          CAMPAÑA NHTSA: {r.NHTSACampaignNumber}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}