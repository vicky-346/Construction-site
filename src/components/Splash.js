import React from 'react';

const Splash = () => {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: '#fff',
      fontFamily: "'Montserrat', 'Segoe UI', 'Arial', sans-serif"
    }}>
      <h1 style={{
        fontSize: '2.5rem',
        fontWeight: 900,
        color: '#fc4a1a',
        letterSpacing: '2px',
        textShadow: '1px 1px 0 #f7b733'
      }}>Welcome to PPS Construction</h1>
    </div>
  );
};

export default Splash;
