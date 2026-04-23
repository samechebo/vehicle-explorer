export function LoadingState({ message = 'Cargando datos...' }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '5rem 2rem', gap: '1.5rem',
    }}>
      {/* Animated logo spinner */}
      <div style={{ position: 'relative', width: 64, height: 64 }}>
        <div style={{
          position: 'absolute', inset: 0,
          border: '2px solid var(--border)',
          borderTopColor: 'var(--accent)',
          borderRadius: '50%',
          animation: 'spin 0.9s linear infinite',
        }} />
        <div style={{
          position: 'absolute', inset: 8,
          border: '2px solid var(--border)',
          borderTopColor: 'var(--accent2)',
          borderRadius: '50%',
          animation: 'spin 1.4s linear infinite reverse',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)', fontSize: '0.6rem', color: 'var(--accent)',
        }}>API</div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <p style={{
          fontFamily: 'var(--font-display)', fontSize: '0.65rem',
          letterSpacing: '0.2em', color: 'var(--accent)',
          marginBottom: '0.5rem',
        }}>
          CONSULTANDO NHTSA
        </p>
        <p style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>{message}</p>
      </div>

      {/* Animated bars */}
      <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', height: 24 }}>
        {[1, 2, 3, 4, 5, 6, 7].map((_, i) => (
          <div key={i} style={{
            width: 4, borderRadius: 2,
            background: 'var(--accent)',
            height: `${8 + (i % 3) * 6}px`,
            animation: `pulse 1s ${i * 0.1}s ease infinite`,
          }} />
        ))}
      </div>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '4rem 2rem', gap: '1rem',
      background: 'var(--bg2)', border: '1px solid rgba(255,59,59,0.2)',
      borderRadius: 'var(--radius-lg)', textAlign: 'center',
    }}>
      <div style={{
        width: 56, height: 56, borderRadius: '50%',
        background: 'rgba(255,59,59,0.1)', border: '1px solid rgba(255,59,59,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.5rem',
      }}>⚠</div>

      <div>
        <p style={{
          fontFamily: 'var(--font-display)', fontSize: '0.65rem',
          letterSpacing: '0.2em', color: 'var(--red)', marginBottom: '0.5rem',
        }}>ERROR DE CONEXIÓN</p>
        <p style={{ color: 'var(--text2)', fontSize: '0.9rem', maxWidth: 380 }}>
          {message || 'No se pudo conectar con la API de NHTSA. Verifica tu conexión a internet.'}
        </p>
      </div>

      {onRetry && (
        <button onClick={onRetry}
          style={{
            marginTop: '0.5rem',
            background: 'transparent', color: 'var(--accent)',
            border: '1px solid var(--accent)', borderRadius: 'var(--radius)',
            padding: '10px 24px', cursor: 'pointer',
            fontFamily: 'var(--font-display)', fontSize: '0.65rem',
            letterSpacing: '0.15em', transition: 'all 0.2s',
          }}
          onMouseEnter={e => { e.target.style.background = 'var(--accent)'; e.target.style.color = 'var(--bg)'; }}
          onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--accent)'; }}
        >
          REINTENTAR
        </button>
      )}
    </div>
  );
}

export function EmptyState({ message }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '4rem 2rem', gap: '1rem',
      textAlign: 'center',
    }}>
      <div style={{
        fontSize: '3rem', opacity: 0.3,
        filter: 'grayscale(1)',
      }}>🚗</div>
      <p style={{
        fontFamily: 'var(--font-display)', fontSize: '0.65rem',
        letterSpacing: '0.2em', color: 'var(--text3)',
      }}>{message || 'SIN RESULTADOS'}</p>
      <p style={{ color: 'var(--text3)', fontSize: '0.85rem' }}>
        Intenta con otra marca o año
      </p>
    </div>
  );
}
