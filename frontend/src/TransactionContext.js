import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const TransactionContext = createContext();
const API_BASE = 'http://localhost:4000'; // Update if backend differs

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    totalSpend: 0,
    count: 0,
    categoryBreakdown: {},
  });
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    setLoading(true);
    const res = await axios.get(`${API_BASE}/transactions`);
    setTransactions(res.data.transactions);
    setSummary(res.data.summary);
    setLoading(false);
  };

  const addTransaction = async (data) => {
    await axios.post(`${API_BASE}/transaction`, data);
    await fetchTransactions();
  };

  const deleteTransaction = async (id) => {
    await axios.delete(`${API_BASE}/transaction/${id}`);
    await fetchTransactions();
  };

  useEffect(() => { fetchTransactions(); }, []);

  return (
    <TransactionContext.Provider value={{
      transactions, summary, loading,
      addTransaction, deleteTransaction, refresh: fetchTransactions,
    }}>
      {children}
    </TransactionContext.Provider>
  );
}
