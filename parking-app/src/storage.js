// Storage utility for persisting user session and parking data

const CURRENT_USER_KEY = 'currentUserPhone';

export function getCurrentUserPhone() {
  try {
    return localStorage.getItem(CURRENT_USER_KEY) || '';
  } catch {
    return '';
  }
}

export function setCurrentUserPhone(phoneNumber) {
  try {
    localStorage.setItem(CURRENT_USER_KEY, phoneNumber);
  } catch {
    // ignore
  }
}

export function clearCurrentUserPhone() {
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
  } catch {
    // ignore
  }
}

function makeParkingKey(phoneNumber) {
  return `parkingData:${phoneNumber}`;
}

export function getParkingData(phoneNumber) {
  try {
    const raw = localStorage.getItem(makeParkingKey(phoneNumber));
    if (!raw) return { parkingNumber: '', description: '' };
    const parsed = JSON.parse(raw);
    return {
      parkingNumber: typeof parsed.parkingNumber === 'string' ? parsed.parkingNumber : '',
      description: typeof parsed.description === 'string' ? parsed.description : '',
    };
  } catch {
    return { parkingNumber: '', description: '' };
  }
}

export function setParkingData(phoneNumber, data) {
  try {
    const toStore = {
      parkingNumber: data?.parkingNumber || '',
      description: data?.description || '',
    };
    localStorage.setItem(makeParkingKey(phoneNumber), JSON.stringify(toStore));
  } catch {
    // ignore
  }
}