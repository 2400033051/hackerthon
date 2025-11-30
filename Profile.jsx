// src/components/sections/Profile.jsx
import React from 'react';

const sectionStyle = {
  padding: 20,
  backgroundColor: 'white',
  borderRadius: 6,
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  maxWidth: 700,
  fontFamily: 'Arial, sans-serif',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: 10,
};

const headCell = {
  border: '1px solid #cbd5e1',
  padding: 8,
  backgroundColor: '#ee6c4d',
  color: 'white',
  textAlign: 'left',
};

const cell = {
  border: '1px solid #cbd5e1',
  padding: 8,
  textAlign: 'left',
};

const Profile = () => {
  const student = {
    name: 'John Doe',
    enrollment: '123456',
    department: 'Computer Science',
    email: 'john.doe@example.com',
    overallCgpa: 8.6,
    averageAttendance: 87, // percent
  };

  return (
    <div style={sectionStyle}>
      <h3 style={{ color: '#3a5068' }}>Student Profile</h3>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={headCell}>Field</th>
            <th style={headCell}>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={cell}>Name</td>
            <td style={cell}>{student.name}</td>
          </tr>
          <tr>
            <td style={cell}>Enrollment No</td>
            <td style={cell}>{student.enrollment}</td>
          </tr>
          <tr>
            <td style={cell}>Department</td>
            <td style={cell}>{student.department}</td>
          </tr>
          <tr>
            <td style={cell}>Email</td>
            <td style={cell}>{student.email}</td>
          </tr>
          <tr>
            <td style={cell}>Overall CGPA</td>
            <td style={cell}>{student.overallCgpa}</td>
          </tr>
          <tr>
            <td style={cell}>Average Attendance</td>
            <td style={cell}>{student.averageAttendance}%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Profile;
