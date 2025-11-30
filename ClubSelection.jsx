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

const ClubSelection = () => {
  const clubs = ['Drama Club', 'Coding Club', 'Sports Club', 'Music Club', 'Debate Club'];
  const [selectedClubs, setSelectedClubs] = React.useState([]);

  const toggleClub = (club) => {
    setSelectedClubs(prev =>
      prev.includes(club) ? prev.filter(c => c !== club) : [...prev, club]
    );
  };

  return (
    <div style={sectionStyle}>
      <h3>Club Selection</h3>
      {clubs.map(club => (
        <label key={club} style={{ display: 'block', margin: '8px 0' }}>
          <input
            type="checkbox"
            checked={selectedClubs.includes(club)}
            onChange={() => toggleClub(club)}
          /> {club}
        </label>
      ))}
      <p>Selected Clubs: {selectedClubs.join(', ') || 'None'}</p>
    </div>
  );
};
export default ClubSelection;