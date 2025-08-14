import React, { useContext } from 'react';
import { TransactionContext } from './TransactionContext';
import { categoryIcons } from './icons';

// Helper: Converts MySQL/DB UTC datetime to local time string
function formatUTCtoLocal(datetimeStr) {
  if (!datetimeStr) return "";
  // Remove any fractional second part, just in case
  let safeStr = String(datetimeStr).split('.')[0];
  try {
    return new Date(safeStr.replace(' ', 'T') + 'Z').toLocaleString();
  } catch {
    return "";
  }
}

function SummaryTable() {
  const { summary, transactions, deleteTransaction } = useContext(TransactionContext);

  return (
    <div>
      <h3 style={{ color: '#305b97', marginBottom: 8 }}>Summary</h3>
      <div style={{ display: 'flex', gap: 30, marginBottom: 8 }}>
        <div>
          <span style={{ fontWeight: 500 }}>Total Spend (INR): </span>
          <span style={{ fontWeight: 'bold', color: '#48b55d' }}>
            {summary.totalSpend.toFixed(2)}
          </span>
        </div>
        <div>
          <span style={{ fontWeight: 500 }}>Transactions: </span>
          <span style={{ fontWeight: 'bold' }}>{summary.count}</span>
        </div>
      </div>
      <table style={{
        width: '100%',
        marginBottom: 14,
        borderCollapse: 'collapse',
        background: 'linear-gradient(90deg,#e3fafb 80%,#fffdfd 100%)',
        borderRadius: 13,
        boxShadow: '0 2px 12px #bbb4',
        overflow: "hidden",
      }}>
        <thead>
          <tr style={{ background: '#e6f4f7' }}>
            <th style={{ padding: 8, textAlign: 'left' }}>Category</th>
            <th style={{ padding: 8, textAlign: 'left' }}>Spend (INR)</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(summary.categoryBreakdown || {}).map(([cat, amt]) =>
            <tr key={cat}>
              <td style={{ padding: 8 }}>
                <img src={categoryIcons[cat]} alt={cat}
                  style={{ width: 22, height: 22, verticalAlign: 'middle', marginRight: 8, borderRadius: "5px" }}
                /><span style={{ fontWeight: "bold", color: "#4b7bda" }}>{cat}</span>
              </td>
              <td style={{ padding: 8, color: '#217754', fontWeight: 'bold' }}>{amt.toFixed(2)}</td>
            </tr>
          )}
        </tbody>
      </table>
      <h4 style={{ color: '#305b97', marginTop: 18 }}>All Transactions</h4>
      <div style={{ maxHeight: 175, overflowY: 'auto', marginBottom: 8 }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          background: '#f4fafc',
          borderRadius: 7,
          fontSize: 14,
          boxShadow: "0 1px 6px #ccc5"
        }}>
          <thead>
            <tr style={{ background: '#e6f4f7' }}>
              <th>Amt</th>
              <th>Curr</th>
              <th>INR</th>
              <th>Cat</th>
              <th>Desc</th>
              <th>Time</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) =>
              <tr key={tx.id} style={{ borderBottom: '1px solid #dde' }}>
                <td>{tx.amount}</td>
                <td>{tx.currency}</td>
                <td style={{ color: '#217754', fontWeight: 500 }}>{tx.amount_in_inr.toFixed(2)}</td>
                <td>
                  <img
                    src={categoryIcons[tx.category]}
                    alt={tx.category}
                    style={{ width: 20, height: 20, verticalAlign: 'middle', marginRight: 5 }}
                  />
                  {tx.category}
                </td>
                <td>{tx.description}</td>
                <td>{formatUTCtoLocal(tx.timestamp_utc)}</td>
                <td>
                  <button
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#aa2222',
                      fontWeight: 'bold',
                      fontSize: 15,
                      outline: 'none'
                    }}
                    title="Delete this transaction"
                    onClick={() => {
                      if (window.confirm('Delete this transaction?')) {
                        deleteTransaction(tx.id);
                      }
                    }}
                  >🗑️</button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default SummaryTable;
