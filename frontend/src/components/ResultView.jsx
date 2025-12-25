import React from 'react';

const ResultView = ({ analysis, loading, error }) => {
  if (loading) {
    return (
      <div style={{
        padding: '2rem',
        textAlign: 'center',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        marginTop: '2rem'
      }}>
        <div style={{
          display: 'inline-block',
          width: '40px',
          height: '40px',
          border: '4px solid #f3f3f3',
          borderTop: '4px solid #3498db',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <p style={{ marginTop: '1rem', color: '#666' }}>Analyzing resume...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        padding: '1.5rem',
        backgroundColor: '#fee',
        color: '#c33',
        borderRadius: '8px',
        marginTop: '2rem',
        border: '1px solid #fcc'
      }}>
        <h4 style={{ margin: '0 0 0.5rem 0' }}>Error</h4>
        <p style={{ margin: 0 }}>{error}</p>
      </div>
    );
  }

  if (!analysis) {
    return null;
  }

  return (
    <div style={{
      marginTop: '2rem',
      padding: '2rem',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      border: '1px solid #dee2e6'
    }}>
      <h3 style={{ marginTop: 0, color: '#2c3e50' }}>Analysis Result</h3>
      <div style={{
        backgroundColor: 'white',
        padding: '1.5rem',
        borderRadius: '4px',
        whiteSpace: 'pre-wrap',
        fontFamily: 'monospace',
        fontSize: '0.9rem',
        lineHeight: '1.6',
        overflowX: 'auto'
      }}>
        {analysis}
      </div>
    </div>
  );
};

export default ResultView;