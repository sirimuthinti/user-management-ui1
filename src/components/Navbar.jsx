import React from 'react';
import { Link } from 'react-router-dom';
import NotificationsDropdown from './NotificationsDropdown';

const Navbar = ({ notifications, showNotifications, toggleNotifications, markAsRead }) => {
  return (
    <nav className="bg-white bg-opacity-70 shadow-md py-4 px-8 flex justify-between items-center relative max-w-7xl mx-auto w-full">
      <div className="flex flex-col items-center">
        <div className="border-2 border-black w-12 h-6 md:w-20 md:h-8 flex items-center justify-center rounded-none">
          <div className="text-sm md:text-lg font-bold text-black">LOGO</div>
        </div>
        <div className="text-[10px] font-bold text-black text-center mt-1 leading-3">
          ESTD<br />2025
        </div>
      </div>
      <div className="flex space-x-4">
        <Link to="/support">
          <button className="text-black hover:text-gray-800">🎧</button>
        </Link>
        <div className="relative">
          <button onClick={toggleNotifications} className="text-gray-600 hover:text-gray-800">
            🔔
          </button>
          <NotificationsDropdown
            notifications={notifications}
            showNotifications={showNotifications}
            markAsRead={markAsRead}
          />
        </div>
        <Link to="/profile">
          <button className="text-gray-600 hover:text-gray-800">👤</button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
