import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import LoginComponent from './components/LoginComponent';
import ParkingDashboard from './components/ParkingDashboard';
import './App.css';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const AppWrapper = styled.div`
  width: 100%;
  max-width: 400px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  min-height: 500px;
`;

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userMobile, setUserMobile] = useState('');

  useEffect(() => {
    // Check if user is already logged in
    const savedMobile = localStorage.getItem('userMobile');
    if (savedMobile) {
      setUserMobile(savedMobile);
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (mobile) => {
    setUserMobile(mobile);
    setIsLoggedIn(true);
    localStorage.setItem('userMobile', mobile);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserMobile('');
    localStorage.removeItem('userMobile');
  };

  return (
    <AppContainer>
      <AppWrapper>
        {isLoggedIn ? (
          <ParkingDashboard 
            userMobile={userMobile} 
            onLogout={handleLogout} 
          />
        ) : (
          <LoginComponent onLogin={handleLogin} />
        )}
      </AppWrapper>
    </AppContainer>
  );
}

export default App;
