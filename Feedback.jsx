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

const Feedback = () => {
  const [feedback, setFeedback] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = () => {
    if (feedback.length > 10) {
      setSubmitted(true);
      setFeedback('');
    } else {
      alert('Please enter at least 10 characters.');
    }
  };

  return (
    <div style={sectionStyle}>
      <h3>Feedback</h3>
      <textarea
        value={feedback}
        onChange={e => setFeedback(e.target.value)}
        rows={5}
        placeholder="Write your feedback here..."
        style={{ ...inputStyle, resize: 'vertical' }}
      />
      <button onClick={handleSubmit} style={buttonStyle}>Submit Feedback</button>
      {submitted && <p>Thank you for your feedback!</p>}
    </div>
  );
};
export default Feedback;