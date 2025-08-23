import React from 'react';
import Header from '../components/Header';

const Referral = () => {
  return (
    <div>
      <Header />
      <div className="container" style={{ padding: '2rem' }}>
        <h1>Referral Program</h1>
        <div style={{ 
          background: 'white', 
          padding: '2rem', 
          borderRadius: '12px',
          marginTop: '2rem',
          textAlign: 'center'
        }}>
          <h3>Invite Friends & Earn</h3>
          <p>Share your referral link and earn rewards in SOL</p>
          {/* Add referral system components here */}
        </div>
      </div>
    </div>
  );
};

export default Referral;
