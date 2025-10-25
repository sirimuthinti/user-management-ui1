import React from 'react';

const ProfileCard = ({ profile }) => {
  const { basicInfo } = profile;
  const fullName = `${basicInfo.firstName || 'Dave'} ${basicInfo.lastName || 'Richards'}`;
  const email = basicInfo.email || 'dave@mail.com';
  const phone = basicInfo.phone || '+91 8332883854';

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 flex items-center">
      <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mr-4">
        👤
      </div>
      <div>
        <h2 className="text-xl font-bold">{fullName}</h2>
        <p className="text-gray-600">{email}</p>
        <p className="text-gray-600">{phone}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
