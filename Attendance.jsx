// src/components/sections/Attendance.jsx
import React from 'react';

const sectionStyle = {
  padding: 20,
  backgroundColor: 'white',
  borderRadius: 6,
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  maxWidth: 750,
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: 10,
};

const cell = {
  border: '1px solid #ccc',
  padding: 8,
  textAlign: 'center',
};

const headCell = {
  ...cell,
  backgroundColor: '#5bc0be',
  color: 'white',
};

const Attendance = ({ courses, selected }) => {
  // fake attendance numbers for now
  const makeAttendanceRow = (course) => {
    const totalClasses = 40; // example
    const attended = 28 + Math.floor(Math.random() * 10); // 28–37
    const absent = totalClasses - attended;
    const percent = ((attended / totalClasses) * 100).toFixed(1);
    return { totalClasses, attended, absent, percent };
  };

  const visibleCourses = courses.filter((c) => selected.includes(c.code));

  return (
    <div style={sectionStyle}>
      <h3>Attendance</h3>
      {visibleCourses.length === 0 ? (
        <p style={{ color: '#64748b' }}>
          No courses selected yet. Go to <strong>Course Selection</strong> and choose your subjects.
        </p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={headCell}>Course</th>
              <th style={headCell}>Lecturer</th>
              <th style={headCell}>Total Classes</th>
              <th style={headCell}>Attended</th>
              <th style={headCell}>Absent</th>
              <th style={headCell}>Attendance %</th>
            </tr>
          </thead>
          <tbody>
            {visibleCourses.map((course) => {
              const row = makeAttendanceRow(course);
              const percentColor =
                row.percent >= 75 ? '#16a34a' : row.percent >= 60 ? '#f59e0b' : '#dc2626';

              return (
                <tr key={course.code}>
                  <td style={cell}>{course.code} - {course.name}</td>
                  <td style={cell}>{course.lecturer}</td>
                  <td style={cell}>{row.totalClasses}</td>
                  <td style={cell}>{row.attended}</td>
                  <td style={cell}>{row.absent}</td>
                  <td style={{ ...cell, color: percentColor, fontWeight: 'bold' }}>
                    {row.percent}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Attendance;
