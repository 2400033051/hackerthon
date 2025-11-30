// src/components/Dashboard.jsx
import React, { useState } from 'react';
import FeePayment from './sections/FeePayment';
import CourseSelection from './sections/CourseSelection';
import Attendance from './sections/Attendance';
import Exams from './sections/Exams';
import Feedback from './sections/Feedback';
import Profile from './sections/Profile';
import Announcements from './sections/Announcements';
import ClubSelection from './sections/ClubSelection';

const Dashboard = () => {
  const [courses] = useState([
    { code: 'CS101', name: 'Introduction to Programming', credits: 4, lecturer: 'Dr. Mehta' },
    { code: 'CS201', name: 'Data Structures', credits: 3, lecturer: 'Prof. Sharma' },
    { code: 'MA102', name: 'Discrete Mathematics', credits: 3, lecturer: 'Dr. Rao' },
    { code: 'PH103', name: 'Engineering Physics', credits: 2, lecturer: 'Dr. Iyer' },
    { code: 'HS104', name: 'Professional Communication', credits: 2, lecturer: 'Ms. Nair' },
  ]);

  const [selectedCourses, setSelectedCourses] = useState([]);
  const [activeSection, setActiveSection] = useState('Profile');

  const renderSection = () => {
    switch (activeSection) {
      case 'Profile':
        return <Profile />;
      case 'FeePayment':
        return <FeePayment />;
      case 'CourseSelection':
        return (
          <CourseSelection
            courses={courses}
            selected={selectedCourses}
            setSelected={setSelectedCourses}
          />
        );
      case 'Attendance':
        return <Attendance courses={courses} selected={selectedCourses} />;
      case 'Exams':
        return <Exams courses={courses} selected={selectedCourses} />;
      case 'Feedback':
        return <Feedback lecturers={courses.map(c => c.lecturer)} />;
      case 'Announcements':
        return <Announcements />;
      case 'ClubSelection':
        return <ClubSelection />;
      default:
        return <Profile />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ width: 220, backgroundColor: '#293241', color: 'white', padding: 20 }}>
        <h3 style={{ color: '#ee6c4d' }}>Student Portal</h3>
        <div style={{ marginTop: 20 }}>
          <button style={navBtnStyle} onClick={() => setActiveSection('Profile')}>
            Profile
          </button>
          <button style={navBtnStyle} onClick={() => setActiveSection('FeePayment')}>
            Fee Payment
          </button>
          <button style={navBtnStyle} onClick={() => setActiveSection('CourseSelection')}>
            Course Selection
          </button>
          <button style={navBtnStyle} onClick={() => setActiveSection('Attendance')}>
            Attendance
          </button>
          <button style={navBtnStyle} onClick={() => setActiveSection('Exams')}>
            Exams
          </button>
          <button style={navBtnStyle} onClick={() => setActiveSection('Feedback')}>
            Feedback
          </button>
          <button style={navBtnStyle} onClick={() => setActiveSection('Announcements')}>
            Announcements
          </button>
          <button style={navBtnStyle} onClick={() => setActiveSection('ClubSelection')}>
            Club Selection
          </button>
        </div>
      </nav>

      <main style={{ flexGrow: 1, padding: 20, backgroundColor: '#f0f4f8' }}>
        <h2 style={{ color: '#3a5068', marginBottom: 16 }}>{activeSection}</h2>
        {renderSection()}
      </main>
    </div>
  );
};

const navBtnStyle = {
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
  fontSize: 14,
};

export default Dashboard;
