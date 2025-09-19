import React from 'react';

const StudentDashboard = ({ user }) => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Student Dashboard</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-2">Welcome, {user.userName}</h2>
        <p className="text-gray-600">Here's your student information</p>
      </div>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Student Profile</h3>
        </div>
        <div className="px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-500">Full Name</h4>
              <p className="mt-1 text-sm text-gray-900">{user.userName}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Email</h4>
              <p className="mt-1 text-sm text-gray-900">{user.email}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">User Type</h4>
              <p className="mt-1 text-sm text-gray-900">{user.userType}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Language</h4>
              <p className="mt-1 text-sm text-gray-900">{user.language}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Standard</h4>
              <p className="mt-1 text-sm text-gray-900">{user.standard}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Address</h4>
              <p className="mt-1 text-sm text-gray-900">{user.address}</p>
            </div>
            <div className="md:col-span-2">
              <h4 className="text-sm font-medium text-gray-500">Subjects</h4>
              <div className="mt-1 flex flex-wrap gap-2">
                {user.subjects.map((subject, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;