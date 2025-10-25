import React, { useState } from 'react';

const BasicInfoForm = ({ profile, saveProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(profile.basicInfo || {
    firstName: 'Dave',
    lastName: 'Richards',
    email: 'dave@mail.com',
    yearOfBirth: '1990',
    gender: 'Male',
    phone: '+91 8332883854',
    alternatePhone: '',
    address: '',
    pincode: '',
    domicileState: '',
    domicileCountry: ''
  });

  const handleSave = () => {
    saveProfile({ ...profile, basicInfo: form });
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Basic Details</h2>
        <button onClick={() => setIsEditing(!isEditing)} className="text-purple-600">✏️</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.keys(form).map(key => (
          <div key={key}>
            <label className="block text-sm font-medium mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1')}</label>
            <input
              type="text"
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              disabled={!isEditing}
              className="w-full p-2 border rounded"
            />
          </div>
        ))}
      </div>
      {isEditing && (
        <button onClick={handleSave} className="mt-4 bg-purple-600 text-white px-4 py-2 rounded">Save</button>
      )}
    </div>
  );
};

export default BasicInfoForm;
