import { useState } from 'react';

export default function Login({ onLogin }) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  function validatePhone(input) {
    // Simple 10-digit validation; adjust as needed
    return /^\d{10}$/.test(input);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validatePhone(phone)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    onLogin(phone);
  }

  return (
    <div className="card" style={{ maxWidth: 420, margin: '2rem auto', textAlign: 'left' }}>
      <h2 style={{ textAlign: 'center', marginTop: 0 }}>Login</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="phone">Mobile Number</label>
        <input
          id="phone"
          type="tel"
          inputMode="numeric"
          pattern="\\d{10}"
          placeholder="e.g. 9876543210"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ''))}
          style={{ width: '100%', padding: '0.6rem', marginTop: 8, marginBottom: 6 }}
        />
        {error && (
          <div style={{ color: '#ff6b6b', fontSize: 12, marginBottom: 8 }}>{error}</div>
        )}
        <button type="submit" style={{ width: '100%' }}>Continue</button>
      </form>
    </div>
  );
}