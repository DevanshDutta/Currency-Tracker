import React from 'react';
import { TransactionProvider } from './TransactionContext';
import TransactionForm from './TransactionForm';
import SummaryTable from './SummaryTable';
import SummaryPieChart from './SummaryPieChart';

const BG_IMAGE_URL = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80";

function App() {
  return (
    <TransactionProvider>
      <div style={{
        minHeight: '100vh',
        background: `url(${BG_IMAGE_URL}) center/cover no-repeat fixed`,
        padding: 0,
        margin: 0
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.88)',
          maxWidth: 700, margin: '40px auto 0', borderRadius: 22,
          padding: 40, boxShadow: '0 16px 48px #4448', backdropFilter: 'blur(2px)',
        }}>
          <header style={{
            display: 'flex', alignItems: 'center', gap: 18,
            padding: '16px 30px',
            background: 'linear-gradient(90deg,#54aeb7 20%, #ffe09c 80%)',
            borderRadius: 18, marginBottom: 24, boxShadow: '0 4px 16px #aaa4',
          }}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Currency Tracker"
              style={{ width: 60, height: 60, marginRight: 15, borderRadius: '50%', background: "#fff9" }}
            />
            <h1 style={{
              margin: 0, color: '#305b97', fontSize: 36, fontWeight: "bold",
              letterSpacing: ".5px", textShadow: "1px 2px 8px #fff9"
            }}>
              Currency Tracker
            </h1>
          </header>
          <TransactionForm />
          <hr style={{ margin: '18px 0', borderColor: '#d4e1ed', borderWidth: '1.2px' }} />
          <SummaryTable />
          <SummaryPieChart />
        </div>
        <footer style={{
          margin: "36px auto 0", textAlign: "center", color: "#fff",
          fontSize: "13px", textShadow: "0 2px 5px #333c", opacity: ".95"
        }}>
          Made with 💙 and React · Background © Unsplash | 2025
        </footer>
      </div>
    </TransactionProvider>
  );
}
export default App;
