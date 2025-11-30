// src/components/sections/FeePayment.jsx
import React, { useState } from 'react';

const sectionStyle = {
  padding: 20,
  backgroundColor: '#f0f4f8',
  borderRadius: 8,
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  maxWidth: 900,
  fontFamily: 'Arial, sans-serif',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: 10,
};

const cell = {
  border: '1px solid #ccc',
  padding: 8,
  textAlign: 'center',
};

const headCell = {
  ...cell,
  backgroundColor: '#ee6c4d',
  color: 'white',
};

const formCard = {
  marginTop: 20,
  padding: 16,
  backgroundColor: 'white',
  borderRadius: 8,
  boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
  display: 'flex',
  gap: 16,
  alignItems: 'flex-end',
  flexWrap: 'wrap',
};

const labelStyle = {
  fontSize: 13,
  color: '#3a5068',
  display: 'block',
  marginBottom: 4,
};

const inputStyle = {
  padding: 8,
  borderRadius: 4,
  border: '1px solid #cbd5e1',
  minWidth: 160,
  fontSize: 14,
};

const buttonStyle = {
  padding: '9px 16px',
  backgroundColor: '#5bc0be',
  color: 'white',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
  fontSize: 14,
};

const errorStyle = {
  marginTop: 8,
  color: '#dc2626',
  fontSize: 13,
};

const successStyle = {
  marginTop: 8,
  color: '#16a34a',
  fontSize: 13,
};

const FeePayment = () => {
  const [rows, setRows] = useState([
    { id: 1, semester: 'Sem 1', total: 40000, paid: 40000 },
    { id: 2, semester: 'Sem 2', total: 42000, paid: 30000 },
    { id: 3, semester: 'Sem 3', total: 45000, paid: 15000 },
  ]);

  const [form, setForm] = useState({
    semesterId: 1,
    amount: '',
    mobile: '',
  });

  const [message, setMessage] = useState({ type: '', text: '' });

  const overallTotal = rows.reduce((s, r) => s + r.total, 0);
  const overallPaid = rows.reduce((s, r) => s + r.paid, 0);
  const overallBalance = overallTotal - overallPaid;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setMessage({ type: '', text: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    const selectedRow = rows.find((r) => r.id === Number(form.semesterId));
    if (!selectedRow) {
      setMessage({ type: 'error', text: 'Invalid semester selected.' });
      return;
    }

    const amount = Number(form.amount);
    const balance = selectedRow.total - selectedRow.paid;

    if (!amount || amount <= 0) {
      setMessage({ type: 'error', text: 'Enter a valid amount.' });
      return;
    }
    if (amount > balance) {
      setMessage({
        type: 'error',
        text: `Amount cannot be more than remaining balance (₹${balance}).`,
      });
      return;
    }
    if (!/^\d{10}$/.test(form.mobile)) {
      setMessage({
        type: 'error',
        text: 'Enter a valid 10‑digit mobile number.',
      });
      return;
    }

    // update the table
    setRows((prev) =>
      prev.map((row) =>
        row.id === Number(form.semesterId)
          ? { ...row, paid: row.paid + amount }
          : row
      )
    );

    setMessage({
      type: 'success',
      text: `Payment of ₹${amount} for ${selectedRow.semester} recorded for mobile ${form.mobile}.`,
    });

    setForm((prev) => ({ ...prev, amount: '' }));
  };

  return (
    <div style={sectionStyle}>
      <h3 style={{ color: '#3a5068' }}>Fee Payment</h3>

      {/* summary table */}
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={headCell}>Semester</th>
            <th style={headCell}>Total Fee (₹)</th>
            <th style={headCell}>Paid Fee (₹)</th>
            <th style={headCell}>Balance (₹)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const balance = row.total - row.paid;
            return (
              <tr key={row.id}>
                <td style={cell}>{row.semester}</td>
                <td style={cell}>{row.total}</td>
                <td style={cell}>{row.paid}</td>
                <td style={cell}>{balance}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td style={{ ...cell, fontWeight: 'bold' }}>Total</td>
            <td style={{ ...cell, fontWeight: 'bold' }}>{overallTotal}</td>
            <td style={{ ...cell, fontWeight: 'bold' }}>{overallPaid}</td>
            <td style={{ ...cell, fontWeight: 'bold' }}>{overallBalance}</td>
          </tr>
        </tfoot>
      </table>

      {/* payment form */}
      <form style={formCard} onSubmit={handleSubmit}>
        <div>
          <label style={labelStyle}>Semester</label>
          <select
            name="semesterId"
            value={form.semesterId}
            onChange={handleChange}
            style={inputStyle}
          >
            {rows.map((row) => (
              <option key={row.id} value={row.id}>
                {row.semester}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={labelStyle}>Amount to pay (₹)</label>
          <input
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Enter amount"
          />
        </div>

        <div>
          <label style={labelStyle}>Student mobile number</label>
          <input
            type="tel"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            style={inputStyle}
            placeholder="10-digit number"
          />
        </div>

        <button type="submit" style={buttonStyle}>
          Submit Payment
        </button>

        {message.text && (
          <div style={message.type === 'error' ? errorStyle : successStyle}>
            {message.text}
          </div>
        )}
      </form>
    </div>
  );
};

export default FeePayment;
