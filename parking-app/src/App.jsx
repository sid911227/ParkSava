import { useEffect, useState } from 'react'
import './App.css'
import Login from './components/Login'
import ParkingForm from './components/ParkingForm'
import { getCurrentUserPhone, setCurrentUserPhone, clearCurrentUserPhone } from './storage'

function App() {
  const [phone, setPhone] = useState('')

  useEffect(() => {
    const existing = getCurrentUserPhone()
    if (existing) setPhone(existing)
  }, [])

  function handleLogin(phoneNumber) {
    setCurrentUserPhone(phoneNumber)
    setPhone(phoneNumber)
  }

  function handleLogout() {
    clearCurrentUserPhone()
    setPhone('')
  }

  const isLoggedIn = Boolean(phone)

  return (
    <>
      <h1>Parking Saver</h1>
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        <ParkingForm phoneNumber={phone} onLogout={handleLogout} />
      )}
    </>
  )
}

export default App
