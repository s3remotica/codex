import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import client from '../api/client';

const colors = ['#1D4ED8', '#059669', '#DC2626', '#D97706', '#7C3AED', '#334155'];

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client.get('/dashboard').then((response) => setData(response.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div className="grid two-col">
      <section className="card stats-grid">
        <div><h3>Today</h3><p>₹ {data.totals.today.toFixed(2)}</p></div>
        <div><h3>This Month</h3><p>₹ {data.totals.month.toFixed(2)}</p></div>
        <div><h3>This Year</h3><p>₹ {data.totals.year.toFixed(2)}</p></div>
      </section>

      <section className="card">
        <h3>Category Summary</h3>
        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data.categoryWise} dataKey="totalAmount" nameKey="category" outerRadius={90} label>
                {data.categoryWise.map((entry, index) => <Cell key={entry.category} fill={colors[index % colors.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="card full-width">
        <h3>Recent Expenses</h3>
        <table>
          <thead><tr><th>Date</th><th>Category</th><th>Amount</th><th>Method</th><th>Notes</th></tr></thead>
          <tbody>
            {data.recentExpenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.date}</td>
                <td>{expense.Category?.name}</td>
                <td>₹ {Number(expense.amount).toFixed(2)}</td>
                <td>{expense.paymentMethod}</td>
                <td>{expense.notes || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default DashboardPage;
