import React from 'react';

const ViewUserModal = ({ user, onClose }) => {
  if (!user) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">View User</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Name</label>
          <p className="p-2 border rounded bg-gray-100">{user.name}</p>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Email</label>
          <p className="p-2 border rounded bg-gray-100">{user.email}</p>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Contact</label>
          <p className="p-2 border rounded bg-gray-100">{user.contact}</p>
        </div>
        <div className="flex justify-end">
          <button onClick={onClose} className="px-4 py-2 bg-purple-600 text-white rounded">Close</button>
        </div>
      </div>
    </div>
  );
};

export default ViewUserModal;
