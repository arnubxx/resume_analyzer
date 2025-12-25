import React from 'react';
import Navbar from '../components/Navbar';
import UploadResume from '../components/UploadResume';

const Home = () => {
  return (
    <div>
      <Navbar />
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem'
      }}>
        <UploadResume />
      </div>
    </div>
  );
};

export default Home;