import React from 'react';
import BfcLogo from '../assets/bfc-logo.png';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <img src={BfcLogo} alt="Bitsafric Logo" className="header-logo" />
      <nav className="header-nav">
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard</a>
        <a href="/payment">Payment</a>
        <a href="/referral">Referral</a>
      </nav>
      <button className="connect-wallet-btn">
        Connect Wallet
      </button>
    </header>
  );
};

export default Header;
