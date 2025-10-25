import React, { useState } from 'react';

const EducationForm = ({ profile, saveProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(profile.education || {
    school: 'Lincoln College',
    degree: 'Bachelors in Technology',
    course: 'Computer Science Engineering',
    year: '2020',
    grade: 'A'
  });

  const handleSave = () => {
    saveProfile({ ...profile, education: form });
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Education Details</h2>
        <button onClick={() => setIsEditing(!isEditing)} className="text-purple-600">✏️</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">School / College</label>
          <input
            type="text"
            value={form.school}
            onChange={(e) => setForm({ ...form, school: e.target.value })}
            disabled={!isEditing}
            className="w-full p-2 border rounded"
            placeholder="e.g. Lincoln College"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Highest degree or equivalent</label>
          <input
            type="text"
            value={form.degree}
            onChange={(e) => setForm({ ...form, degree: e.target.value })}
            disabled={!isEditing}
            className="w-full p-2 border rounded"
            placeholder="e.g. Bachelors in Technology"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Course</label>
          <input
            type="text"
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
            disabled={!isEditing}
            className="w-full p-2 border rounded"
            placeholder="e.g. Computer Science Engineering"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Year of completion</label>
          <input
            type="text"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
            disabled={!isEditing}
            className="w-full p-2 border rounded"
            placeholder="YYYY"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Grade</label>
          <input
            type="text"
            value={form.grade}
            onChange={(e) => setForm({ ...form, grade: e.target.value })}
            disabled={!isEditing}
            className="w-full p-2 border rounded"
            placeholder="Enter here"
          />
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Skills</label>
          <textarea
            value={form.skills || ''}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            disabled={!isEditing}
            className="w-full p-2 border rounded"
            placeholder="Enter here"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Projects</label>
          <textarea
            value={form.projects || ''}
            onChange={(e) => setForm({ ...form, projects: e.target.value })}
            disabled={!isEditing}
            className="w-full p-2 border rounded"
            placeholder="Enter here"
          />
        </div>
      </div>
      {isEditing && (
        <button onClick={handleSave} className="mt-4 bg-purple-600 text-white px-4 py-2 rounded">Save</button>
      )}
    </div>
  );
};

export default EducationForm;
