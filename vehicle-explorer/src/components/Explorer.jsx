import { useState, useCallback } from 'react';
import SearchBar from './SearchBar';
import VehicleCard from './VehicleCard';
import DetailPanel from './DetailPanel';
import { LoadingState, ErrorState, EmptyState } from './States';
import { getMakes, getModelsForMake, getModelsForMakeYear } from '../utils/api';

const PAGE_SIZE = 20;

export default function Explorer() {
  const [results, setResults]     = useState([]);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);
  const [query, setQuery]         = useState(null);
  const [page, setPage]           = useState(1);
  const [selected, setSelected]   = useState(null);
  const [lastSearch, setLastSearch] = useState(null);

  const doSearch = useCallback(async ({ make, year }) => {
    if (!make) return;
    setLoading(true);
    setError(null);
    setResults([]);
    setPage(1);
    setQuery({ make, year });
    setLastSearch({ make, year });
    try {
      let data;
      if (year) {
        data = await getModelsForMakeYear(make, year);
      } else {
        data = await getModelsForMake(make);
      }
      setResults(data);
    } catch (e) {
      setError(e.message || 'Error al consultar la API');
    } finally {
      setLoading(false);
    }
  }, []);

  const totalPages = Math.ceil(results.length / PAGE_SIZE);
  const pageData   = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <section id="explorer" style={{ padding: '6rem 4rem 4rem', maxWidth: 1400, margin: '0 auto' }}>
      {/* Section header */}
      <div style={{ marginBottom: '2.5rem', animation: 'fadeInUp 0.5s ease both' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '5px 14px', borderRadius: 100,
          border: '1px solid var(--border)',
          background: 'rgba(255,200,50,0.05)',
          marginBottom: '1rem',
        }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--text3)' }}>
            EXPLORADOR DE VEHÍCULOS
          </span>
        </div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
          fontWeight: 900, color: 'var(--text)', letterSpacing: '-0.02em',
        }}>
          BUSCA TU <span style={{ color: 'var(--accent)' }}>VEHÍCULO</span>
        </h2>
        <p style={{ color: 'var(--text2)', marginTop: '0.5rem', fontFamily: 'var(--font-body)' }}>
          Datos oficiales de NHTSA · más de 11,000 fabricantes registrados
        </p>
      </div>

      <SearchBar onSearch={doSearch} loading={loading} />

      {/* Stats bar */}
      {results.length > 0 && !loading && (
        <div style={{
          display: 'flex', gap: '1.5rem', alignItems: 'center',
          marginBottom: '1.5rem', flexWrap: 'wrap',
          animation: 'fadeIn 0.4s ease',
        }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: '0.6rem',
            letterSpacing: '0.15em', color: 'var(--text3)',
          }}>
            <span style={{ color: 'var(--accent)', fontSize: '1.1rem', fontWeight: 700 }}>
              {results.length}
            </span>{' '}
            MODELOS ENCONTRADOS
            {query?.make && <> · <span style={{ color: 'var(--text2)' }}>{query.make.toUpperCase()}</span></>}
            {query?.year && <> · <span style={{ color: 'var(--text2)' }}>{query.year}</span></>}
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.15em', color: 'var(--text3)' }}>
              PÁGINA {page} / {totalPages}
            </span>
          </div>
        </div>
      )}

      {/* Content states */}
      {loading && <LoadingState message={`Buscando modelos de ${lastSearch?.make || ''}...`} />}
      {error && !loading && <ErrorState message={error} onRetry={() => lastSearch && doSearch(lastSearch)} />}
      {!loading && !error && query && results.length === 0 && <EmptyState message={`SIN RESULTADOS PARA "${query.make.toUpperCase()}"`} />}

      {/* Grid */}
      {!loading && !error && pageData.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1rem',
        }}>
          {pageData.map((model, i) => (
            <VehicleCard
              key={`${model.Model_Id || i}-${model.Model_Name}`}
              model={model}
              make={query.make}
              index={i}
              selected={selected?.model?.Model_Id === model.Model_Id}
              onSelect={({ model, make }) => setSelected({ model, make })}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && !loading && (
        <div style={{
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          gap: '8px', marginTop: '3rem', flexWrap: 'wrap',
        }}>
          <PaginationBtn
            onClick={() => { setPage(p => Math.max(1, p - 1)); window.scrollTo({ top: document.getElementById('explorer').offsetTop, behavior: 'smooth' }); }}
            disabled={page === 1}
          >← ANTERIOR</PaginationBtn>

          {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
            let p;
            if (totalPages <= 7) { p = i + 1; }
            else if (page <= 4) { p = i + 1; }
            else if (page >= totalPages - 3) { p = totalPages - 6 + i; }
            else { p = page - 3 + i; }
            return (
              <PaginationBtn key={p} onClick={() => { setPage(p); window.scrollTo({ top: document.getElementById('explorer').offsetTop - 80, behavior: 'smooth' }); }} active={p === page}>
                {p}
              </PaginationBtn>
            );
          })}

          <PaginationBtn
            onClick={() => { setPage(p => Math.min(totalPages, p + 1)); window.scrollTo({ top: document.getElementById('explorer').offsetTop - 80, behavior: 'smooth' }); }}
            disabled={page === totalPages}
          >SIGUIENTE →</PaginationBtn>
        </div>
      )}

      {/* Welcome prompt */}
      {!query && !loading && (
        <div style={{
          textAlign: 'center', padding: '4rem 2rem',
          animation: 'fadeIn 0.6s ease',
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem', opacity: 0.2 }}>🚗</div>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--text3)' }}>
            ESCRIBE UNA MARCA O SELECCIONA UNA POPULAR
          </p>
        </div>
      )}

      {/* Detail modal */}
      {selected && (
        <DetailPanel vehicle={selected} onClose={() => setSelected(null)} />
      )}

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          section { padding: 4rem 1.5rem 3rem !important; }
        }
      `}</style>
    </section>
  );
}

function PaginationBtn({ children, onClick, disabled, active }) {
  return (
    <button onClick={onClick} disabled={disabled}
      style={{
        background: active ? 'var(--accent)' : 'var(--surface)',
        color: active ? 'var(--bg)' : disabled ? 'var(--text3)' : 'var(--text)',
        border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 'var(--radius)',
        padding: '8px 16px', cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'var(--font-display)', fontSize: '0.6rem',
        letterSpacing: '0.1em', opacity: disabled ? 0.4 : 1,
        transition: 'all 0.2s', minWidth: 40,
      }}
    >
      {children}
    </button>
  );
}
