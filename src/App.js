import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Users from './pages/Users';
import MyProfile from './pages/MyProfile';
import Support from './pages/Support';

function App() {
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Welcome to the app!', read: false },
    { id: 2, message: 'Your profile has been updated.', read: false },
    { id: 3, message: 'New user added.', read: true }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar
          notifications={notifications}
          showNotifications={showNotifications}
          toggleNotifications={toggleNotifications}
          markAsRead={markAsRead}
        />
        <Routes>
          <Route path="/" element={<Users />} />
          <Route path="/profile" element={<MyProfile />} />
          <Route path="/support" element={<Support />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
