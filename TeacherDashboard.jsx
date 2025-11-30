// src/components/TeacherDashboard.jsx
import React, { useState } from 'react';

const TeacherDashboard = () => {
  const [activeSection, setActiveSection] = useState('Profile');

  const teacher = {
    name: 'Dr. Mehta',
    id: 'T102',
    department: 'Computer Science',
    course: 'CS201 - Data Structures',
    email: 'mehta@college.edu',
  };

  const [students, setStudents] = useState([
    { id: 1, name: 'Amit Patel', roll: 'CS21', present: 18, total: 20, internal: 16 },
    { id: 2, name: 'Sara Khan', roll: 'CS22', present: 16, total: 20, internal: 14 },
    { id: 3, name: 'Rohit Das', roll: 'CS23', present: 20, total: 20, internal: 18 },
  ]);

  const markAttendance = (id, isPresent) => {
    setStudents(prev =>
      prev.map(s =>
        s.id === id
          ? {
              ...s,
              total: s.total + 1,
              present: isPresent ? s.present + 1 : s.present,
            }
          : s
      )
    );
  };

  const updateInternal = (id, value) => {
    const marks = Number(value);
    if (Number.isNaN(marks) || marks < 0 || marks > 20) return;
    setStudents(prev =>
      prev.map(s => (s.id === id ? { ...s, internal: marks } : s))
    );
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'Profile':
        return (
          <div style={sectionStyle}>
            <h3>Teacher Profile</h3>
            <table style={tableStyle}>
              <tbody>
                <tr>
                  <td style={cellLabel}>Name</td>
                  <td style={cellValue}>{teacher.name}</td>
                </tr>
                <tr>
                  <td style={cellLabel}>Teacher ID</td>
                  <td style={cellValue}>{teacher.id}</td>
                </tr>
                <tr>
                  <td style={cellLabel}>Department</td>
                  <td style={cellValue}>{teacher.department}</td>
                </tr>
                <tr>
                  <td style={cellLabel}>Course Assigned</td>
                  <td style={cellValue}>{teacher.course}</td>
                </tr>
                <tr>
                  <td style={cellLabel}>Email</td>
                  <td style={cellValue}>{teacher.email}</td>
                </tr>
              </tbody>
            </table>
          </div>
        );

      case 'Attendance':
        return (
          <div style={sectionStyle}>
            <h3>Attendance Section</h3>
            <p style={hintStyle}>Mark students present or absent for today.</p>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={headCell}>Roll</th>
                  <th style={headCell}>Student Name</th>
                  <th style={headCell}>Present</th>
                  <th style={headCell}>Total</th>
                  <th style={headCell}>%</th>
                  <th style={headCell}>Today</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => {
                  const pct = ((s.present / s.total) * 100).toFixed(1);
                  return (
                    <tr key={s.id}>
                      <td style={cell}>{s.roll}</td>
                      <td style={cell}>{s.name}</td>
                      <td style={cell}>{s.present}</td>
                      <td style={cell}>{s.total}</td>
                      <td style={cell}>{pct}%</td>
                      <td style={cell}>
                        <button
                          style={{ ...btnSmall, backgroundColor: '#16a34a' }}
                          onClick={() => markAttendance(s.id, true)}
                        >
                          Present
                        </button>
                        <button
                          style={{ ...btnSmall, backgroundColor: '#dc2626' }}
                          onClick={() => markAttendance(s.id, false)}
                        >
                          Absent
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );

      case 'Exams':
        return (
          <div style={sectionStyle}>
            <h3>Exam / Internal Marks Section</h3>
            <p style={hintStyle}>Enter internal marks out of 20 for each student.</p>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={headCell}>Roll</th>
                  <th style={headCell}>Student Name</th>
                  <th style={headCell}>Internal /20</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id}>
                    <td style={cell}>{s.roll}</td>
                    <td style={cell}>{s.name}</td>
                    <td style={cell}>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        value={s.internal}
                        onChange={e => updateInternal(s.id, e.target.value)}
                        style={{ width: 70, padding: 4, borderRadius: 4, border: '1px solid #cbd5e1' }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ width: 220, backgroundColor: '#293241', color: 'white', padding: 20 }}>
        <h3 style={{ color: '#ee6c4d', marginBottom: 20 }}>Teacher Portal</h3>
        <button style={navBtn} onClick={() => setActiveSection('Profile')}>Profile</button>
        <button style={navBtn} onClick={() => setActiveSection('Attendance')}>Attendance Section</button>
        <button style={navBtn} onClick={() => setActiveSection('Exams')}>Exam Section</button>
      </nav>

      <main style={{ flexGrow: 1, padding: 20, backgroundColor: '#f0f4f8' }}>
        {renderSection()}
      </main>
    </div>
  );
};

/* styles */
const navBtn = {
  display: 'block',
  width: '100%',
  marginTop: 10,
  padding: '10px 15px',
  backgroundColor: '#393e46',
  border: 'none',
  color: 'white',
  textAlign: 'left',
  cursor: 'pointer',
  borderRadius: 4,
};

const sectionStyle = {
  padding: 16,
  backgroundColor: 'white',
  borderRadius: 8,
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  maxWidth: 900,
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: 10,
};

const headCell = {
  border: '1px solid #cbd5e1',
  padding: 8,
  backgroundColor: '#5bc0be',
  color: 'white',
  textAlign: 'center',
};

const cell = {
  border: '1px solid #cbd5e1',
  padding: 8,
  textAlign: 'center',
};

const cellLabel = {
  border: '1px solid #cbd5e1',
  padding: 8,
  width: '35%',
  backgroundColor: '#f8fafc',
  fontWeight: 'bold',
};

const cellValue = {
  border: '1px solid #cbd5e1',
  padding: 8,
};

const btnSmall = {
  padding: '4px 8px',
  borderRadius: 4,
  border: 'none',
  color: 'white',
  cursor: 'pointer',
  fontSize: 12,
  marginRight: 4,
};

const hintStyle = {
  fontSize: 13,
  color: '#64748b',
};

export default TeacherDashboard;
