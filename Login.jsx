// src/components/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setUserRole }) => {
  const [form, setForm] = useState({
    username: '',
    password: '',
    captchaInput: '',
    role: 'student',        // "student" or "teacher" or "admin"
  });
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function generateCaptcha() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = '';
    for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleRefreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setForm(prev => ({ ...prev, captchaInput: '' }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!form.username || !form.password) {
      setError('Please enter username and password.');
      return;
    }
    if (form.captchaInput.toUpperCase() !== captcha) {
      setError('Captcha is incorrect. Try again.');
      handleRefreshCaptcha();
      return;
    }

    // mock credentials check – here you could add real checks per role
    // for now, anything non‑empty is accepted
    setUserRole(form.role);      // "student" -> Dashboard, "teacher" -> TeacherDashboard
    navigate('/dashboard');
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleLogin} style={cardStyle}>
        <h2 style={{ color: '#3a5068', marginBottom: 20 }}>ERP Login</h2>

        <label style={labelStyle}>Username</label>
        <input
          style={inputStyle}
          type="text"
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Enter username"
        />

        <label style={labelStyle}>Password</label>
        <input
          style={inputStyle}
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter password"
        />

        <label style={labelStyle}>Captcha</label>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
          <div style={captchaBoxStyle}>{captcha}</div>
          <button type="button" onClick={handleRefreshCaptcha} style={smallButtonStyle}>
            Refresh
          </button>
        </div>
        <input
          style={inputStyle}
          type="text"
          name="captchaInput"
          value={form.captchaInput}
          onChange={handleChange}
          placeholder="Enter captcha text"
        />

        <label style={labelStyle}>Role</label>
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select>

        {error && <p style={{ color: 'red', marginTop: 8 }}>{error}</p>}

        <button type="submit" style={buttonStyle}>
          Login
        </button>
      </form>
    </div>
  );
};

const containerStyle = {
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: '#f0f4f8',
};

const cardStyle = {
  width: 350,
  padding: 24,
  borderRadius: 10,
  background: 'white',
  boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
  fontFamily: 'Arial, sans-serif',
};

const labelStyle = {
  fontSize: 14,
  marginBottom: 4,
  color: '#3a5068',
  display: 'block',
};

const inputStyle = {
  width: '100%',
  padding: 8,
  marginBottom: 12,
  borderRadius: 4,
  border: '1px solid #ccc',
  fontSize: 14,
  boxSizing: 'border-box',
};

const buttonStyle = {
  width: '100%',
  padding: '10px 0',
  marginTop: 10,
  backgroundColor: '#5bc0be',
  border: 'none',
  color: 'white',
  fontSize: 16,
  borderRadius: 6,
  cursor: 'pointer',
};

const smallButtonStyle = {
  marginLeft: 10,
  padding: '6px 10px',
  backgroundColor: '#ee6c4d',
  border: 'none',
  color: 'white',
  borderRadius: 4,
  cursor: 'pointer',
  fontSize: 12,
};

const captchaBoxStyle = {
  padding: '8px 12px',
  backgroundColor: '#293241',
  color: 'white',
  borderRadius: 4,
  letterSpacing: 3,
  fontWeight: 'bold',
};

export default Login;
