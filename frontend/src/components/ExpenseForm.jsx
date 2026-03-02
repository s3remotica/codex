import { useEffect, useState } from 'react';

const defaultData = { amount: '', categoryId: '', date: '', paymentMethod: 'Cash', notes: '' };

const ExpenseForm = ({ categories, initialValues, onSubmit, onCancel, loading }) => {
  const [form, setForm] = useState(defaultData);

  useEffect(() => {
    setForm(initialValues || defaultData);
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    onSubmit({ ...form, amount: Number(form.amount), categoryId: Number(form.categoryId) });
  };

  return (
    <form onSubmit={submit} className="card form-grid">
      <label>Amount<input type="number" name="amount" value={form.amount} min="1" step="0.01" onChange={handleChange} required /></label>
      <label>Category
        <select name="categoryId" value={form.categoryId} onChange={handleChange} required>
          <option value="">Select category</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label>Date<input type="date" name="date" value={form.date} onChange={handleChange} required /></label>
      <label>Payment Method
        <select name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
          {['Cash', 'UPI', 'Card', 'Bank'].map((method) => <option key={method}>{method}</option>)}
        </select>
      </label>
      <label className="full">Notes<textarea name="notes" value={form.notes} onChange={handleChange} rows="3" /></label>
      <div className="actions full">
        <button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Expense'}</button>
        {onCancel && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
};

export default ExpenseForm;
