import React, { useState, useEffect } from 'react';
import AddUserModal from '../components/AddUserModal';
import ViewUserModal from '../components/ViewUserModal';
import EditUserModal from '../components/EditUserModal';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem('users')) || [];
    setUsers(storedUsers);
    setLoading(false);
  }, []);

  const addUser = (user) => {
    const newUsers = [...users, { ...user, id: Date.now() }];
    setUsers(newUsers);
    localStorage.setItem('users', JSON.stringify(newUsers));
    setShowModal(false);
  };

  const editUserDetails = (id, updatedUser) => {
    const newUsers = users.map(user => user.id === id ? { ...user, ...updatedUser } : user);
    setUsers(newUsers);
    localStorage.setItem('users', JSON.stringify(newUsers));
  };

  const deleteUser = (id) => {
    const newUsers = users.filter(user => user.id !== id);
    setUsers(newUsers);
    localStorage.setItem('users', JSON.stringify(newUsers));
  };

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl">Users</h2>
          <button
            onClick={() => setShowModal(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
          >
            + Add User
          </button>
        </div>
        <table className="w-full table-auto">
          <thead>
            <tr className="border-b">
              <th className="text-left p-2">Sr. No</th>
              <th className="text-left p-2">Username</th>
              <th className="text-left p-2">Email</th>
              <th className="text-left p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id} className="border-b">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{user.name}</td>
                <td className="p-2">{user.email}</td>
                <td className="p-2 flex space-x-2">
                  <button onClick={() => setViewUser(user)} className="text-blue-500">👁️</button>
                  <button onClick={() => setEditUser(user)} className="text-yellow-500">✏️</button>
                  <button onClick={() => deleteUser(user.id)} className="text-red-500">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showModal && <AddUserModal onClose={() => setShowModal(false)} onAdd={addUser} />}
      {viewUser && <ViewUserModal user={viewUser} onClose={() => setViewUser(null)} />}
      {editUser && <EditUserModal user={editUser} onClose={() => setEditUser(null)} onEdit={editUserDetails} />}
    </div>
  );
};

export default Users;
