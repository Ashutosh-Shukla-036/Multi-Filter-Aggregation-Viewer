import { useState } from 'react';

const FIELDS = [
  'categoryFilter',
  'branchFilter',
  'supplierFilter',
  'articleNo',
  'fabric',
  'concept',
  'printType',
];

export default function Aggregate() {
  const [filters, setFilters] = useState({});
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const updateFilter = (k, v) => setFilters(prev => ({ ...prev, [k]: v }));

  const run = async () => {
    setLoading(true);
    setError('');
    setData(null);
    try {
      const params = new URLSearchParams();
      for (const k of Object.keys(filters)) {
        const v = filters[k];
        if (v && String(v).trim() !== '') params.set(k, v);
      }
      const url = `http://localhost:4000/aggregate?${params.toString()}`;
      const res = await fetch(url);
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Failed');
      setData(json);
    } catch (e) {
      setError(String(e.message || e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: 24 }}>
      <h1>Dynamic Aggregation</h1>
      <p>Enter any combination of filters.</p>
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {FIELDS.map(f => (
          <label key={f} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span>{f}</span>
            <input placeholder={`Filter by ${f}`} value={filters[f] || ''} onChange={e => updateFilter(f, e.target.value)} />
          </label>
        ))}
      </section>
      <div style={{ marginTop: 12 }}>
        <button onClick={run} disabled={loading}>
          {loading ? 'Running…' : 'Run aggregation'}
        </button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>

      {data && (
        <section style={{ marginTop: 24 }}>
          <h2>Results</h2>
          <p>Total matched rows: {data.counts?.totalMatched ?? 0}</p>
          {data.result && Object.keys(data.result).length === 0 && (
            <p>No remaining fields to aggregate (all fields were filtered).</p>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {Object.entries(data.result || {}).map(([k, values]) => (
              <div key={k}>
                <h3>{k}</h3>
                <ul>
                  {(values || []).map((v, i) => (
                    <li key={i}>{v}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
