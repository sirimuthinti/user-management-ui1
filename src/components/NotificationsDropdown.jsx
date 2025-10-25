import React from 'react';

const NotificationsDropdown = ({ notifications, showNotifications, markAsRead }) => {
  if (!showNotifications) return null;

  return (
    <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Notifications</h3>
        <ul className="space-y-2">
          {notifications.map(notif => (
            <li
              key={notif.id}
              className={`p-2 rounded ${notif.read ? 'bg-gray-100' : 'bg-blue-50'}`}
              onClick={() => markAsRead(notif.id)}
            >
              <p className="text-sm">{notif.message}</p>
              {!notif.read && <span className="text-xs text-blue-600">New</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default NotificationsDropdown;
