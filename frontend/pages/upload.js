import { useState } from 'react';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [clear, setClear] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    if (!file) {
      setError('Please choose an Excel file (.xlsx)');
      return;
    }
    try {
      setLoading(true);
      const fd = new FormData();
      fd.append('file', file);
      fd.append('clear', String(clear));
      const res = await fetch('http://localhost:4000/import/upload', {
        method: 'POST',
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Upload failed');
      setResult(json);
    } catch (err) {
      setError(String(err.message || err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: 24 }}>
      <h1>Upload Excel and Import</h1>
      <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 480 }}>
        <input
          type="file"
          accept=".xls,.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input type="checkbox" checked={clear} onChange={(e) => setClear(e.target.checked)} />
          <span>Clear existing data before import</span>
        </label>
        <button type="submit" disabled={loading}>
          {loading ? 'Importing…' : 'Upload and Import'}
        </button>
      </form>

      {error && <p style={{ color: 'red', marginTop: 12 }}>{error}</p>}
      {result && (
        <div style={{ marginTop: 16 }}>
          <h2>Import complete</h2>
          <p>Inserted rows: {result.inserted}</p>
          <p>Total rows in DB: {result.total}</p>
        </div>
      )}

      <p style={{ marginTop: 24 }}>
        Back to <a href="/">home</a> or go to <a href="/aggregate">/aggregate</a>
      </p>
    </main>
  );
}