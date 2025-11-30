// src/components/sections/CourseSelection.jsx
import React from 'react';

const wrapperStyle = {
  padding: 20,
  backgroundColor: '#f0f4f8',
  borderRadius: 8,
  maxWidth: 800,
  fontFamily: 'Arial, sans-serif',
};

const headerStyle = {
  marginBottom: 10,
  color: '#3a5068',
};

const listStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  marginTop: 10,
};

const cardStyle = (selected) => ({
  padding: 16,
  borderRadius: 10,
  background: selected ? 'linear-gradient(135deg, #5bc0be, #3a5068)' : 'white',
  color: selected ? 'white' : '#293241',
  boxShadow: '0 3px 8px rgba(0,0,0,0.15)',
  border: selected ? '2px solid #ee6c4d' : '1px solid #d0d7e2',
  cursor: 'pointer',
  transition: 'transform 0.15s ease, box-shadow 0.15s ease',
  display: 'flex',
  flexDirection: 'column',
  minHeight: 90,
});

const topRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 6,
};

const pillStyle = {
  display: 'inline-block',
  padding: '3px 10px',
  borderRadius: 999,
  backgroundColor: 'rgba(238,108,77,0.15)',
  color: '#ee6c4d',
  fontSize: 12,
  marginRight: 6,
};

const footerStyle = {
  marginTop: 18,
  paddingTop: 10,
  borderTop: '1px solid #ccd6e3',
  fontSize: 14,
  color: '#3a5068',
};

const buttonStyle = {
  marginTop: 10,
  padding: '9px 16px',
  backgroundColor: '#5bc0be',
  border: 'none',
  color: 'white',
  borderRadius: 6,
  cursor: 'pointer',
  fontSize: 14,
};

const CourseSelection = ({ courses, selected, setSelected }) => {
  // if Dashboard still passes only 5 courses, extend here
  const fullCourses = [
    ...courses,
    { code: 'CS301', name: 'Database Systems', credits: 3, lecturer: 'Dr. Kulkarni' },
    { code: 'CS302', name: 'Operating Systems', credits: 4, lecturer: 'Prof. Verma' },
    { code: 'CS303', name: 'Computer Networks', credits: 3, lecturer: 'Dr. Banerjee' },
  ];

  const toggleCourse = (code) => {
    setSelected((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const totalCredits = fullCourses
    .filter((c) => selected.includes(c.code))
    .reduce((sum, c) => sum + c.credits, 0);

  const handleSubmit = () => {
    alert(
      selected.length === 0
        ? 'No courses selected.'
        : `You selected: ${selected.join(', ')}\nTotal credits: ${totalCredits}`
    );
  };

  return (
    <div style={wrapperStyle}>
      <h3 style={headerStyle}>Course Selection</h3>
      <p style={{ color: '#64748b', fontSize: 14 }}>
        Tap any course card to select or unselect it. Use the submit button to confirm choices.
      </p>

      <div style={listStyle}>
        {fullCourses.map((course) => {
          const isSelected = selected.includes(course.code);
          return (
            <div
              key={course.code}
              style={{
                ...cardStyle(isSelected),
                transform: isSelected ? 'translateX(4px)' : 'none',
              }}
              onClick={() => toggleCourse(course.code)}
            >
              <div style={topRowStyle}>
                <div>
                  <span style={pillStyle}>{course.code}</span>
                  <span
                    style={{
                      ...pillStyle,
                      backgroundColor: 'rgba(91,192,190,0.15)',
                      color: '#5bc0be',
                    }}
                  >
                    {course.credits} credits
                  </span>
                </div>
                {isSelected && (
                  <span style={{ fontSize: 12 }}>✅ Selected</span>
                )}
              </div>

              <div>
                <h4 style={{ margin: '4px 0 2px', fontSize: 16 }}>
                  {course.name}
                </h4>
                <p style={{ margin: 0, fontSize: 13 }}>
                  Lecturer: <strong>{course.lecturer}</strong>
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <button type="button" style={buttonStyle} onClick={handleSubmit}>
        Submit Selected Courses
      </button>

      <div style={footerStyle}>
        <strong>Selected courses:</strong>{' '}
        {selected.length === 0 ? 'None' : selected.join(', ')}
        <br />
        <strong>Total credits:</strong> {totalCredits}
      </div>
    </div>
  );
};

export default CourseSelection;
