import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const DashboardContainer = styled.div`
  padding: 30px;
  background: white;
  min-height: 500px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid #f0f0f0;
`;

const Title = styled.h1`
  color: #333;
  font-size: 24px;
  font-weight: 600;
  margin: 0;
`;

const UserInfo = styled.div`
  color: #666;
  font-size: 14px;
`;

const LogoutButton = styled.button`
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #667eea;
    color: white;
  }
`;

const ParkingSection = styled.div`
  margin-bottom: 30px;
`;

const SectionTitle = styled.h2`
  color: #333;
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 20px;
`;

const InputGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
  font-size: 14px;
`;

const Input = styled.input`
  width: 100%;
  padding: 15px;
  border: 2px solid #e1e5e9;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.3s ease;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 15px;
  border: 2px solid #e1e5e9;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.3s ease;
  box-sizing: border-box;
  min-height: 100px;
  resize: vertical;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

const Button = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 15px 30px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-right: 10px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
  }

  &:last-child {
    margin-right: 0;
  }
`;

const SecondaryButton = styled(Button)`
  background: #f8f9fa;
  color: #666;
  border: 2px solid #e1e5e9;

  &:hover {
    background: #e9ecef;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const CurrentParkingCard = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 25px;
  border-radius: 16px;
  margin-bottom: 30px;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
`;

const ParkingNumber = styled.div`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 10px;
  text-align: center;
`;

const ParkingDescription = styled.div`
  font-size: 16px;
  opacity: 0.9;
  text-align: center;
  line-height: 1.4;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #666;
  background: #f8f9fa;
  border-radius: 16px;
  margin-bottom: 30px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
  flex-wrap: wrap;
`;

const ParkingDashboard = ({ userMobile, onLogout }) => {
  const [parkingNumber, setParkingNumber] = useState('');
  const [description, setDescription] = useState('');
  const [currentParking, setCurrentParking] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Storage key based on user mobile number
  const getStorageKey = () => `parking_data_${userMobile}`;

  // Load parking data on component mount
  useEffect(() => {
    const savedData = localStorage.getItem(getStorageKey());
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setCurrentParking(parsed);
      } catch (error) {
        console.error('Error parsing saved parking data:', error);
      }
    }
  }, [userMobile]);

  const saveParkingData = () => {
    if (!parkingNumber.trim()) {
      alert('Please enter a parking number');
      return;
    }

    const parkingData = {
      number: parkingNumber.trim(),
      description: description.trim(),
      updatedAt: new Date().toISOString()
    };

    localStorage.setItem(getStorageKey(), JSON.stringify(parkingData));
    setCurrentParking(parkingData);
    setParkingNumber('');
    setDescription('');
    setIsEditing(false);
  };

  const startEditing = () => {
    if (currentParking) {
      setParkingNumber(currentParking.number);
      setDescription(currentParking.description);
    }
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setParkingNumber('');
    setDescription('');
    setIsEditing(false);
  };

  const clearParkingData = () => {
    if (window.confirm('Are you sure you want to clear your parking information?')) {
      localStorage.removeItem(getStorageKey());
      setCurrentParking(null);
      setParkingNumber('');
      setDescription('');
      setIsEditing(false);
    }
  };

  return (
    <DashboardContainer>
      <Header>
        <div>
          <Title>My Parking</Title>
          <UserInfo>Mobile: {userMobile}</UserInfo>
        </div>
        <LogoutButton onClick={onLogout}>Logout</LogoutButton>
      </Header>

      {currentParking && !isEditing ? (
        <CurrentParkingCard>
          <ParkingNumber>{currentParking.number}</ParkingNumber>
          {currentParking.description && (
            <ParkingDescription>{currentParking.description}</ParkingDescription>
          )}
        </CurrentParkingCard>
      ) : !isEditing ? (
        <EmptyState>
          <h3>No parking information saved</h3>
          <p>Save your parking number and description for easy access</p>
        </EmptyState>
      ) : null}

      {isEditing || !currentParking ? (
        <ParkingSection>
          <SectionTitle>
            {currentParking ? 'Update Parking Information' : 'Save Parking Information'}
          </SectionTitle>
          
          <InputGroup>
            <Label htmlFor="parkingNumber">Parking Number *</Label>
            <Input
              id="parkingNumber"
              type="text"
              value={parkingNumber}
              onChange={(e) => setParkingNumber(e.target.value)}
              placeholder="Enter parking number (e.g., A123, B45, etc.)"
            />
          </InputGroup>

          <InputGroup>
            <Label htmlFor="description">Description (Optional)</Label>
            <TextArea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add any additional details about your parking spot..."
            />
          </InputGroup>

          <ButtonGroup>
            <Button onClick={saveParkingData}>Save Parking Info</Button>
            {(currentParking || isEditing) && (
              <SecondaryButton onClick={cancelEditing}>Cancel</SecondaryButton>
            )}
          </ButtonGroup>
        </ParkingSection>
      ) : (
        <ButtonGroup>
          <Button onClick={startEditing}>Update Parking Info</Button>
          <SecondaryButton onClick={clearParkingData}>Clear Parking Info</SecondaryButton>
        </ButtonGroup>
      )}
    </DashboardContainer>
  );
};

export default ParkingDashboard;