import React from 'react';
import Header from '../components/Header';
import Testimonials from '../components/Testimonials';

const LandingPage = () => {
  return (
    <div>
      <Header />
      {/* Main hero section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #0f123b 0%, #1a237e 100%)',
        color: 'white',
        padding: '4rem 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
            BitsolHunter
          </h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
            From Seed Capital to Serum - Your Solana Job Hunting Platform
          </p>
          <div style={{ marginTop: '2rem' }}>
            <button style={{
              padding: '12px 30px',
              background: 'linear-gradient(135deg, #7b73f7, #4a54e1)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1.1rem',
              cursor: 'pointer',
              margin: '0 10px'
            }}>
              Get Started
            </button>
            <button style={{
              padding: '12px 30px',
              background: 'transparent',
              color: 'white',
              border: '2px solid white',
              borderRadius: '8px',
              fontSize: '1.1rem',
              cursor: 'pointer',
              margin: '0 10px'
            }}>
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section style={{ padding: '4rem 0', background: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Why Choose BitsolHunter?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '12px' }}>
              <h3>🚀 Instant Job Matching</h3>
              <p>AI-powered job matching on the Solana blockchain</p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '12px' }}>
              <h3>💸 Crypto Payments</h3>
              <p>Get paid in SOL and other Solana tokens</p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '12px' }}>
              <h3>🔒 Secure & Transparent</h3>
              <p>Blockchain-based verification and smart contracts</p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
    </div>
  );
};

export default LandingPage;
