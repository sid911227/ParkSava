# Parking App

A React-based parking management application that allows users to save and manage their parking information with mobile number authentication.

## Features

- **Mobile Number Authentication**: Simple login using a 10-digit mobile number
- **Persistent Parking Data**: Save parking number and description that persists across sessions
- **User-Specific Storage**: Each user's data is stored separately based on their mobile number
- **Modern UI**: Beautiful, responsive design with gradient backgrounds and smooth animations
- **Logout & Login**: Maintain parking data even after logout/login cycles

## How to Use

### 1. Login
- Enter your 10-digit mobile number
- Click "Login" to access the dashboard

### 2. Save Parking Information
- Enter your parking number (e.g., A123, B45, etc.)
- Optionally add a description for additional details
- Click "Save Parking Info"

### 3. View Saved Information
- Your parking number will be displayed prominently
- Description appears below if provided
- Information persists even after logout

### 4. Update Information
- Click "Update Parking Info" to modify existing data
- Make changes and save, or cancel to keep current data

### 5. Clear Information
- Click "Clear Parking Info" to remove all saved data
- Confirmation dialog prevents accidental deletion

### 6. Logout
- Click "Logout" to return to login screen
- Your parking data remains saved for next login

## Technical Features

- **localStorage**: Data persistence using browser's local storage
- **User Isolation**: Each mobile number has separate storage
- **Form Validation**: Input validation for mobile numbers and required fields
- **Responsive Design**: Works on desktop and mobile devices
- **Modern Styling**: Styled Components for beautiful, maintainable CSS

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation
1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App
```bash
npm start
```

The app will open at `http://localhost:3000`

### Building for Production
```bash
npm run build
```

## Technologies Used

- React 18
- Styled Components
- localStorage for data persistence
- Modern CSS with gradients and animations

## Data Storage

The app uses localStorage to persist parking information. Data is stored with keys based on the user's mobile number, ensuring that each user's information is kept separate and secure within the browser.

Data format:
```json
{
  "number": "A123",
  "description": "Near the elevator, level 2",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

## Browser Compatibility

This app works on all modern browsers that support:
- ES6+ JavaScript features
- localStorage API
- CSS Grid and Flexbox
- CSS custom properties (CSS variables)
