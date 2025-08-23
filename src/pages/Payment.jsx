import React from 'react';
import Header from '../components/Header';

const Payment = () => {
  return (
    <div>
      <Header />
      <div className="container" style={{ padding: '2rem' }}>
        <h1>Payment Gateway</h1>
        <div style={{ 
          background: 'white', 
          padding: '2rem', 
          borderRadius: '12px',
          marginTop: '2rem',
          maxWidth: '500px',
          margin: '2rem auto'
        }}>
          <h3>Make a Payment</h3>
          <p>Secure crypto payments on Solana blockchain</p>
          {/* Add payment form components here */}
        </div>
      </div>
    </div>
  );
};

export default Payment;
