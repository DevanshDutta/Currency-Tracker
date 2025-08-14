import React, { useState, useContext } from 'react';
import { TransactionContext } from './TransactionContext';
import { categoryIcons } from './icons';

function TransactionForm() {
  const { addTransaction } = useContext(TransactionContext);
  const [form, setForm] = useState({ amount: '', currency: 'INR', category: 'Food', description: '' });
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      await addTransaction(form);
      setForm({ amount: '', currency: 'INR', category: 'Food', description: '' });
    } catch (err) {
      setError(err?.response?.data?.error || 'Submission failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      marginBottom: '24px',
      display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center',
      background: 'linear-gradient(90deg, #f8fafd 80%, #ffe09c 90%)',
      borderRadius: '14px', padding: '12px 15px', boxShadow: '0 2px 12px #aaa2',
    }}>
      <input
        type="number" name="amount" placeholder="Amount" min="0.01" step="0.01"
        value={form.amount}
        onChange={handleChange}
        required
        style={{ padding: 9, borderRadius: 6, border: '1px solid #bbb', flexBasis: 100, background: '#fafafe' }}
      />
      <select name="currency" value={form.currency}
        onChange={handleChange}
        style={{ padding: 9, borderRadius: 6, border: '1px solid #bbb', background: '#fafafe' }}>
        <option value="INR">INR</option>
        <option value="USD">USD</option>
      </select>
      <select name="category" value={form.category}
        onChange={handleChange}
        style={{ padding: 9, borderRadius: 6, border: '1px solid #bbb', background: '#fafafe' }}>
        {Object.entries(categoryIcons).map(([cat, url]) =>
          <option key={cat} value={cat}>{cat}</option>
        )}
      </select>
      <span>
        <img src={categoryIcons[form.category]}
          alt={form.category}
          style={{ width: 22, height: 22, marginLeft: 4, verticalAlign: 'middle', borderRadius: "5px" }}
        />
      </span>
      <input
        type="text" name="description" placeholder="Description" maxLength="100"
        value={form.description}
        onChange={handleChange}
        style={{ padding: 9, borderRadius: 6, border: '1px solid #bbb', flex: '1', background: '#fafafe' }}
      />
      <button type="submit"
        style={{
          background: 'linear-gradient(90deg,#305b97 60%,#54aeb7 100%)',
          color: 'white', borderRadius: 7, border: 'none', padding: '9px 18px', cursor: 'pointer', fontWeight: 'bold'
        }}>
        Add
      </button>
      {error && <div style={{ color: 'red', marginTop: 5, width: '100%' }}>{error}</div>}
    </form>
  );
}
export default TransactionForm;
