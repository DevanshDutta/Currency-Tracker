const express = require('express');
const cors = require('cors');
const axios = require('axios');
const mysql = require('mysql2/promise');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 4000;

// ---- Replace these with your actual MySQL/XAMPP credentials ----
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',           // Default XAMPP username
  password: '',           // Add password if you've set one
  database: 'currency_tracker_db',
});

// ---- Exchange Rate (API Key & Manual Fallback) ----
const ACCESS_KEY = '3d24f4d26ace058a9449421f8fda2a72'; // your API key
const MANUAL_USD_INR_RATE = 87.65; // fallback if API unavailable

let cachedRate = null;
let cacheTime = 0;
const CACHE_DURATION = 15 * 60 * 1000;

async function getExchangeRate() {
  const now = Date.now();
  if (cachedRate && now - cacheTime < CACHE_DURATION) return cachedRate;
  try {
    const url = `https://api.exchangerate.host/latest?base=USD&symbols=INR&access_key=${ACCESS_KEY}`;
    const res = await axios.get(url);
    const rate = res.data?.rates?.INR;
    if (rate && typeof rate === "number") {
      cachedRate = rate; cacheTime = now;
      return rate;
    } else {
      cachedRate = MANUAL_USD_INR_RATE; cacheTime = now;
      return MANUAL_USD_INR_RATE;
    }
  } catch (err) {
    cachedRate = MANUAL_USD_INR_RATE; cacheTime = now;
    return MANUAL_USD_INR_RATE;
  }
}

// ---- Transaction Add ----
app.post('/transaction', async (req, res) => {
  const { amount, currency, category, description } = req.body;

  if (!amount || isNaN(amount) || amount <= 0)
    return res.status(400).json({ error: 'Amount must be positive' });
  if (description && description.length > 100)
    return res.status(400).json({ error: 'Description too long (max 100 chars)' });
  if (!['INR', 'USD'].includes(currency))
    return res.status(400).json({ error: 'Invalid currency' });
  if (!['Food', 'Travel', 'Utilities', 'Other'].includes(category))
    return res.status(400).json({ error: 'Invalid category' });

  let amountInINR = amount;
  if (currency === 'USD') {
    const rate = await getExchangeRate();
    amountInINR = amount * rate;
  }
  const timestamp = new Date().toISOString().slice(0, 19).replace('T', ' ');

  try {
    const [result] = await pool.execute(
      `INSERT INTO transactions (amount, currency, amount_in_inr, category, description, timestamp_utc, pending_conversion)
       VALUES (?, ?, ?, ?, ?, ?, 0)`,
      [amount, currency, amountInINR, category, description || '', timestamp]
    );
    res.json({ id: result.insertId });
  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// ---- All Transactions & Summary ----
app.get('/transactions', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM transactions ORDER BY timestamp_utc DESC');
    const totalSpend = rows.reduce((sum, tx) => sum + (tx.amount_in_inr || 0), 0);
    const categoryBreakdown = {};
    rows.forEach(tx => {
      categoryBreakdown[tx.category] = (categoryBreakdown[tx.category] || 0) + (tx.amount_in_inr || 0);
    });
    res.json({
      transactions: rows,
      summary: {
        totalSpend,
        count: rows.length,
        categoryBreakdown,
      },
    });
  } catch (err) {
    console.error('Transaction summary error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// ---- DELETE Transaction ----
app.delete('/transaction/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const [result] = await pool.execute('DELETE FROM transactions WHERE id = ?', [id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ error: 'Transaction not found' });
    res.json({ success: true });
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// ---- Health Check ----
app.get('/', (req, res) => res.send('Currency Tracker API running'));

app.listen(PORT, () => console.log(`Backend running on ${PORT}`));
