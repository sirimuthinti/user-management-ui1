import React from 'react';

const Tabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { key: 'basic', label: 'Basic Info' },
    { key: 'education', label: 'Education & Skills' },
    { key: 'experience', label: 'Experience' }
  ];

  return (
    <div className="flex space-x-4 border-b">
      {tabs.map(tab => (
        <button
          key={tab.key}
          onClick={() => setActiveTab(tab.key)}
          className={`py-2 px-4 ${activeTab === tab.key ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600'}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
