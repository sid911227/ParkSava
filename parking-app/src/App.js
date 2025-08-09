import React, { useState, useEffect } from 'react';
import './App.css';

// Storage keys for localStorage
const STORAGE_KEYS = {
  USER_PHONE: 'parking_app_user_phone',
  PARKING_DATA: 'parking_app_parking_data'
};

// Login Component
function Login({ onLogin }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Basic phone number validation
    const phoneRegex = /^[+]?[\d\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(phoneNumber.trim())) {
      setError('Please enter a valid mobile number');
      return;
    }

    // Store user phone in localStorage and login
    localStorage.setItem(STORAGE_KEYS.USER_PHONE, phoneNumber.trim());
    onLogin(phoneNumber.trim());
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Parking App</h1>
        <h2>Login with Mobile Number</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="phone">Mobile Number</label>
            <input
              type="tel"
              id="phone"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter your mobile number"
              required
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

// Parking Management Component
function ParkingManager({ userPhone, onLogout }) {
  const [parkingNumber, setParkingNumber] = useState('');
  const [description, setDescription] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Load saved parking data on component mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEYS.PARKING_DATA);
    if (savedData) {
      try {
        const { parkingNumber: savedParking, description: savedDesc } = JSON.parse(savedData);
        setParkingNumber(savedParking || '');
        setDescription(savedDesc || '');
      } catch (error) {
        console.error('Error loading parking data:', error);
      }
    }
  }, []);

  // Save parking data to localStorage whenever it changes
  const saveParkingData = (parking, desc) => {
    const dataToSave = {
      parkingNumber: parking,
      description: desc,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.PARKING_DATA, JSON.stringify(dataToSave));
  };

  const handleSave = () => {
    saveParkingData(parkingNumber, description);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    // Reload from localStorage to cancel changes
    const savedData = localStorage.getItem(STORAGE_KEYS.PARKING_DATA);
    if (savedData) {
      try {
        const { parkingNumber: savedParking, description: savedDesc } = JSON.parse(savedData);
        setParkingNumber(savedParking || '');
        setDescription(savedDesc || '');
      } catch (error) {
        console.error('Error reloading parking data:', error);
      }
    } else {
      setParkingNumber('');
      setDescription('');
    }
    setIsEditing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.USER_PHONE);
    onLogout();
  };

  return (
    <div className="parking-container">
      <div className="parking-card">
        <div className="header">
          <h1>Parking Management</h1>
          <div className="user-info">
            <span>Logged in as: {userPhone}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>

        <div className="parking-form">
          <div className="input-group">
            <label htmlFor="parking-number">Parking Number</label>
            <input
              type="text"
              id="parking-number"
              value={parkingNumber}
              onChange={(e) => setParkingNumber(e.target.value)}
              placeholder="Enter parking number"
              disabled={!isEditing && parkingNumber}
              className={!isEditing && parkingNumber ? 'disabled' : ''}
            />
          </div>

          <div className="input-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description about the parking spot"
              rows="4"
              disabled={!isEditing && (parkingNumber || description)}
              className={!isEditing && (parkingNumber || description) ? 'disabled' : ''}
            />
          </div>

          <div className="button-group">
            {!isEditing && (parkingNumber || description) ? (
              <button onClick={handleEdit} className="edit-btn">
                Edit Parking Info
              </button>
            ) : (
              <>
                <button onClick={handleSave} className="save-btn">
                  Save Parking Info
                </button>
                {(parkingNumber || description) && (
                  <button onClick={handleCancel} className="cancel-btn">
                    Cancel
                  </button>
                )}
              </>
            )}
          </div>

          {parkingNumber && (
            <div className="saved-info">
              <h3>Current Parking Information:</h3>
              <p><strong>Parking Number:</strong> {parkingNumber}</p>
              {description && <p><strong>Description:</strong> {description}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is already logged in on app start
  useEffect(() => {
    const savedPhone = localStorage.getItem(STORAGE_KEYS.USER_PHONE);
    if (savedPhone) {
      setUser(savedPhone);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (phoneNumber) => {
    setUser(phoneNumber);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  return (
    <div className="App">
      {user ? (
        <ParkingManager userPhone={user} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
