import React, { useState, useEffect } from 'react';
import ProfileCard from '../components/ProfileCard';
import Tabs from '../components/Tabs';
import BasicInfoForm from '../components/BasicInfoForm';
import EducationForm from '../components/EducationForm';
import ExperienceForm from '../components/ExperienceForm';

const MyProfile = () => {
  const [activeTab, setActiveTab] = useState('basic');
  const [profile, setProfile] = useState({
    name: 'Dave Richards',
    email: 'dave@mail.com',
    phone: '+91 8332883854',
    basicInfo: {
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
    },
    education: {},
    experience: {}
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedProfile = JSON.parse(localStorage.getItem('profile')) || profile;
    setProfile(storedProfile);
    setLoading(false);
  }, []);

  const saveProfile = (newProfile) => {
    setProfile(newProfile);
    localStorage.setItem('profile', JSON.stringify(newProfile));
  };

  if (loading) return <div className="p-4">Loading profile...</div>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>
      <ProfileCard profile={profile} />
      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="mt-6">
        {activeTab === 'basic' && <BasicInfoForm profile={profile} saveProfile={saveProfile} />}
        {activeTab === 'education' && <EducationForm profile={profile} saveProfile={saveProfile} />}
        {activeTab === 'experience' && <ExperienceForm profile={profile} saveProfile={saveProfile} />}
      </div>
    </div>
  );
};

export default MyProfile;
