import React, { useContext } from 'react';
import { TransactionContext } from './TransactionContext';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { categoryIcons } from './icons';
ChartJS.register(ArcElement, Tooltip, Legend);

function SummaryPieChart() {
  const { summary } = useContext(TransactionContext);
  const entries = Object.entries(summary.categoryBreakdown || {}).filter(([cat, amt]) => amt > 0);
  const categories = entries.map(([cat]) => cat);
  const values = entries.map(([_, amt]) => amt);
  const categoryColors = { Food: '#ff6384', Travel: '#36a2eb', Utilities: '#cc65fe', Other: '#ffce56' };

  if (!categories.length) return <p>No converted transactions to chart.</p>;
  return (
    <div style={{ maxWidth: '420px', margin: '24px auto 0', textAlign: 'center', borderRadius: "16px", background: "#f9fcffcc", boxShadow: "0 2px 12px #bdd2" }}>
      <h3 style={{ color: '#305b97', marginBottom: 5 }}>Category Breakdown</h3>
      <Pie
        data={{
          labels: categories,
          datasets: [{
            data: values,
            backgroundColor: categories.map(c => categoryColors[c] || '#bbb')
          }]
        }}
        options={{ plugins: { legend: { position: 'bottom' } } }}
        style={{ margin: 'auto' }}
      />
      <div style={{ marginTop: 9, display: 'flex', gap: 18, justifyContent: 'center' }}>
        {categories.map(cat =>
          <span key={cat} style={{ textAlign: 'center', display: 'inline-block' }}>
            <img src={categoryIcons[cat]} alt={cat} style={{ width: 20, height: 20, marginBottom: 2, borderRadius: "4px" }} /><br />
            <span style={{ color: categoryColors[cat], fontWeight: 500 }}>{cat}</span>
          </span>
        )}
      </div>
    </div>
  );
}
export default SummaryPieChart;
