import { useEffect, useState } from 'react';
import client from '../api/client';

const ReportsPage = () => {
  const [monthly, setMonthly] = useState([]);
  const [category, setCategory] = useState([]);

  useEffect(() => {
    client.get('/reports/monthly').then((res) => setMonthly(res.data));
    client.get('/reports/category').then((res) => setCategory(res.data));
  }, []);

  const exportCsv = async () => {
    const response = await client.get('/reports/export/csv', { responseType: 'blob' });
    const url = window.URL.createObjectURL(response.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'expenses.csv';
    a.click();
  };

  return (
    <div className="grid two-col">
      <section className="card">
        <h3>Monthly Report</h3>
        <ul>{monthly.map((row) => <li key={row.month}>{row.month}: ₹ {Number(row.totalAmount).toFixed(2)}</li>)}</ul>
      </section>
      <section className="card">
        <h3>Category-wise Report</h3>
        <ul>{category.map((row) => <li key={row.category}>{row.category}: ₹ {Number(row.totalAmount).toFixed(2)} ({row.entries} expenses)</li>)}</ul>
      </section>
      <section className="card full-width">
        <h3>Export</h3>
        <button onClick={exportCsv}>Export CSV</button>
      </section>
    </div>
  );
};

export default ReportsPage;
