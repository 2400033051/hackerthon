import React from 'react';

const sectionStyle = {
  padding: 20,
  backgroundColor: 'white',
  borderRadius: 6,
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  maxWidth: 600,
};

const inputStyle = {
  padding: 8,
  width: '100%',
  marginBottom: 15,
  borderRadius: 4,
  border: '1px solid #ccc',
  fontSize: 16,
  boxSizing: 'border-box',
};

const buttonStyle = {
  padding: '10px 20px',
  backgroundColor: '#5bc0be',
  border: 'none',
  color: 'white',
  borderRadius: 5,
  cursor: 'pointer',
  fontSize: 16,
};

const tableCellStyle = {
  border: '1px solid #ccc',
  padding: 8,
  textAlign: 'left',
};

const Announcements = () => {
  const announcements = [
    { id: 1, title: 'Exam Schedule Released', date: '2025-11-25' },
    { id: 2, title: 'New Club Activities', date: '2025-11-28' },
    { id: 3, title: 'Holiday Notice: December 15', date: '2025-11-29' },
  ];

  return (
    <div style={sectionStyle}>
      <h3>Announcements</h3>
      <ul>
        {announcements.map(a => (
          <li key={a.id}>
            <strong>{a.title}</strong> <em>({a.date})</em>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Announcements;