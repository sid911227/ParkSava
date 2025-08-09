import { useEffect, useState } from 'react';
import { getParkingData, setParkingData } from '../storage';

export default function ParkingForm({ phoneNumber, onLogout }) {
  const [parkingNumber, setParkingNumber] = useState('');
  const [description, setDescription] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const { parkingNumber: p, description: d } = getParkingData(phoneNumber);
    setParkingNumber(p);
    setDescription(d);
  }, [phoneNumber]);

  function handleSave(e) {
    e.preventDefault();
    setParkingData(phoneNumber, { parkingNumber, description });
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <div className="card" style={{ maxWidth: 640, margin: '2rem auto', textAlign: 'left' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>Your Parking</h2>
        <button onClick={onLogout} style={{ background: '#444', borderColor: '#444' }}>Logout</button>
      </div>
      <div style={{ color: '#888', fontSize: 12, marginTop: 4 }}>Logged in as: {phoneNumber}</div>
      <form onSubmit={handleSave} style={{ marginTop: 16 }}>
        <label htmlFor="parkingNumber">Parking Number</label>
        <input
          id="parkingNumber"
          type="text"
          placeholder="e.g. B2-145"
          value={parkingNumber}
          onChange={(e) => setParkingNumber(e.target.value)}
          style={{ width: '100%', padding: '0.6rem', marginTop: 8, marginBottom: 12 }}
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          placeholder="Add details like level, landmarks, or notes..."
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: '100%', padding: '0.6rem', marginTop: 8, marginBottom: 12, resize: 'vertical' }}
        />

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button type="submit">Save</button>
          {saved && <span style={{ color: '#61dafb' }}>Saved</span>}
        </div>
      </form>
    </div>
  );
}