import React from 'react';

const Navbar = () => {
  return (
    <nav style={{
      backgroundColor: '#2c3e50',
      padding: '1rem 2rem',
      color: 'white',
      marginBottom: '2rem'
    }}>
      <h1 style={{ margin: 0, fontSize: '1.5rem' }}>AI Resume Analyzer</h1>
      <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', opacity: 0.8 }}>
        Analyze resumes with AI-powered insights
      </p>
    </nav>
  );
};

export default Navbar;