import { useEffect, useState } from 'react';
import client from '../api/client';
import ExpenseForm from '../components/ExpenseForm';

const ExpensesPage = () => {
  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1 });
  const [filters, setFilters] = useState({ categoryId: '', startDate: '', endDate: '' });
  const [editing, setEditing] = useState(null);

  const fetchCategories = async () => {
    const { data } = await client.get('/categories');
    setCategories(data);
  };

  const fetchExpenses = async (page = 1) => {
    const { data } = await client.get('/expenses', { params: { ...filters, page, limit: 10 } });
    setExpenses(data.data);
    setMeta(data.meta);
  };

  useEffect(() => { fetchCategories(); }, []);
  useEffect(() => { fetchExpenses(1); }, [filters.categoryId, filters.startDate, filters.endDate]);

  const saveExpense = async (payload) => {
    if (editing) await client.put(`/expenses/${editing.id}`, payload);
    else await client.post('/expenses', payload);
    setEditing(null);
    fetchExpenses(meta.page);
  };

  const deleteExpense = async (id) => {
    await client.delete(`/expenses/${id}`);
    fetchExpenses(meta.page);
  };

  return (
    <div className="stack">
      <h2>{editing ? 'Edit Expense' : 'Add Expense'}</h2>
      <ExpenseForm
        categories={categories}
        initialValues={editing ? { ...editing, categoryId: editing.categoryId, amount: Number(editing.amount) } : null}
        onSubmit={saveExpense}
        onCancel={() => setEditing(null)}
      />

      <section className="card">
        <h3>Filters</h3>
        <div className="inline-filters">
          <select value={filters.categoryId} onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}>
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input type="date" value={filters.startDate} onChange={(e) => setFilters({ ...filters, startDate: e.target.value })} />
          <input type="date" value={filters.endDate} onChange={(e) => setFilters({ ...filters, endDate: e.target.value })} />
        </div>
      </section>

      <section className="card">
        <h3>Expenses List</h3>
        <table>
          <thead><tr><th>Date</th><th>Category</th><th>Amount</th><th>Payment</th><th>Notes</th><th /></tr></thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.date}</td>
                <td>{expense.Category?.name}</td>
                <td>₹ {Number(expense.amount).toFixed(2)}</td>
                <td>{expense.paymentMethod}</td>
                <td>{expense.notes || '-'}</td>
                <td>
                  <button className="secondary" onClick={() => setEditing(expense)}>Edit</button>
                  <button className="danger" onClick={() => deleteExpense(expense.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination">
          <button disabled={meta.page <= 1} onClick={() => fetchExpenses(meta.page - 1)}>Prev</button>
          <span>Page {meta.page} / {meta.totalPages}</span>
          <button disabled={meta.page >= meta.totalPages} onClick={() => fetchExpenses(meta.page + 1)}>Next</button>
        </div>
      </section>
    </div>
  );
};

export default ExpensesPage;
