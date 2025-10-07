import { useEffect, useState } from 'react';

export default function Home() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRows = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch('http://localhost:4000/rows?limit=200');
        const data = await res.json();
        if (!data.ok) throw new Error(data.error || 'Failed');
        setRows(data.rows || []);
      } catch (e) {
        setError(String(e.message || e));
      } finally {
        setLoading(false);
      }
    };
    fetchRows();
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>Multi-Filter Aggregation Viewer</h1>
      <p>Base table: CategoryShortName, BranchAlias, SupplierAlias, SupplierName, ArticleNo, NetSlsQty, NetAmount, NetSlsCostValue</p>
      <p>
        Go to <a href="/aggregate">/aggregate</a> for dynamic breakdown by filters. Or <a href="/upload">/upload</a> to import an Excel file from the browser.
      </p>
      {loading && <p>Loading…</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <table border={1} cellPadding={6} style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>CategoryShortName</th>
            <th>BranchAlias</th>
            <th>SupplierAlias</th>
            <th>SupplierName</th>
            <th>ArticleNo</th>
            <th>NetSlsQty</th>
            <th>NetAmount</th>
            <th>NetSlsCostValue</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={idx}>
              <td>{r.categoryShortName}</td>
              <td>{r.branchAlias}</td>
              <td>{r.supplierAlias}</td>
              <td>{r.supplierName}</td>
              <td>{r.articleNo}</td>
              <td>{r.netSlsQty}</td>
              <td>{r.netAmount}</td>
              <td>{r.netSlsCostValue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
