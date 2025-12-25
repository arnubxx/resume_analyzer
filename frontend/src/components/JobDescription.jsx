import React, { useState } from 'react';

const JobDescription = ({ onJobDescriptionChange }) => {
  const [jobDescription, setJobDescription] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setJobDescription(value);
    if (onJobDescriptionChange) {
      onJobDescriptionChange(value);
    }
  };

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3>Job Description (Optional)</h3>
      <textarea
        rows="8"
        style={{
          width: '100%',
          padding: '0.75rem',
          fontSize: '1rem',
          border: '1px solid #ddd',
          borderRadius: '4px',
          fontFamily: 'inherit'
        }}
        value={jobDescription}
        onChange={handleChange}
        placeholder="Paste job description here to compare with the resume..."
      />
    </div>
  );
};

export default JobDescription;