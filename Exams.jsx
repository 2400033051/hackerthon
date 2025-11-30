import React from 'react';

const sectionStyle = {
  padding: 20,
  backgroundColor: 'white',
  borderRadius: 6,
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  maxWidth: 800,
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
  backgroundColor: '#5bc0be',
  color: 'white',
  textAlign: 'center',
};

const cell = {
  border: '1px solid #cbd5e1',
  padding: 8,
  textAlign: 'center',
};

const Exams = ({ courses, selected }) => {
  // demo internal marks per course; in real app this would come from backend
  const internalMarks = {
    CS101: 17,
    CS201: 18,
    MA102: 15,
    PH103: 16,
    HS104: 19,
    CS301: 18,
    CS302: 16,
    CS303: 17,
  };

  const visibleCourses = courses.filter(c => selected.includes(c.code));

  return (
    <div style={sectionStyle}>
      <h3 style={{ color: '#3a5068' }}>Internal Marks</h3>
      {visibleCourses.length === 0 ? (
        <p style={{ color: '#64748b', fontSize: 14 }}>
          No courses selected. Please select courses in the Course Selection section.
        </p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={headCell}>Course</th>
              <th style={headCell}>Lecturer</th>
              <th style={headCell}>Credits</th>
              <th style={headCell}>Internal Marks /20</th>
              <th style={headCell}>Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleCourses.map(course => {
              const marks = internalMarks[course.code] ?? '-';
              const status =
                typeof marks === 'number'
                  ? marks >= 16
                    ? 'Good'
                    : marks >= 10
                    ? 'Average'
                    : 'Need Improvement'
                  : 'Pending';
              return (
                <tr key={course.code}>
                  <td style={cell}>{course.code} - {course.name}</td>
                  <td style={cell}>{course.lecturer}</td>
                  <td style={cell}>{course.credits}</td>
                  <td style={cell}>{marks}</td>
                  <td style={cell}>{status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Exams;
