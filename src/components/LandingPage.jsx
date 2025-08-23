import React from 'react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import './LandingPage.css';

const LandingPage = () => {
  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "Professional Crypto Trader",
      avatar: "AJ",
      content: "SolHunter completely transformed how I manage my Solana portfolio. The automated trading features have increased my returns by 37%!"
    },
    {
      id: 2,
      name: "Maria Rodriguez",
      role: "DeFi Enthusiast",
      avatar: "MR",
      content: "The referral program alone is worth it. I've earned over 5 SOL just by sharing with friends who also love the platform."
    },
    {
      id: 3,
      name: "James Wilson",
      role: "Beginner Investor",
      avatar: "JW",
      content: "As someone new to crypto, SolHunter made it easy to understand and start earning. The interface is intuitive and the support team is fantastic."
    }
  ];

  // FAQ data
  const faqItems = [
    {
      question: "How do I connect my wallet?",
      answer: "Click the 'Connect Wallet' button in the top right corner and select your preferred wallet from the options provided."
    },
    {
      question: "Is SolHunter secure?",
      answer: "Yes, we use industry-standard security practices and never have access to your funds or private keys."
    },
    {
      question: "What trading pairs are supported?",
      answer: "We support all major Solana trading pairs including SOL/USDC, SOL/USDT, and various meme coins."
    }
  ];

  return (
    <div className="landing-page">
      {/* Header Section */}
      <header>
        <div className="container header-content">
          <div className="logo">
            <i className="fas fa-dragon"></i>
            <span>SolHunter</span>
          </div>
          <nav>
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#faq">FAQ</a>
          </nav>
          <WalletMultiButton className="connect-btn" />
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Maximize Your Solana Earnings</h1>
          <p>SolHunter is the advanced dashboard that helps you track, analyze, and optimize your Solana investments with powerful trading tools and automation.</p>
          
          <div className="hero-buttons">
            <button className="btn btn-primary">
              <i className="fas fa-bolt"></i> Get Started
            </button>
            <button className="btn btn-secondary">
              <i className="fas fa-info-circle"></i> Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" id="features">
        <div className="container">
          <div className="section-title">
            <h2>Powerful Features</h2>
            <p>Everything you need to maximize your Solana investment in one place</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Real-time Analytics</h3>
              <p>Track your portfolio performance with live charts and detailed metrics.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-robot"></i>
              </div>
              <h3>Auto Trading Bots</h3>
              <p>Set up automated trading strategies that execute based on market conditions.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Referral Program</h3>
              <p>Earn passive income by referring friends and getting a percentage of their fees.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Secure Wallet Integration</h3>
              <p>Connect your existing wallet securely - we never have access to your funds.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-bell"></i>
              </div>
              <h3>Smart Alerts</h3>
              <p>Get notified about market movements, price targets, and trading opportunities.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-trophy"></i>
              </div>
              <h3>Yield Optimization</h3>
              <p>Automatically move your assets between different protocols for maximum returns.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <div className="section-title">
            <h2>How It Works</h2>
            <p>Get started with SolHunter in three simple steps</p>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Connect Wallet</h3>
              <p>Securely connect your Solana wallet using Phantom, Solflare, or other supported wallets.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Configure Settings</h3>
              <p>Set up your trading preferences, risk tolerance, and investment goals.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Start Earning</h3>
              <p>Activate the bots and watch your portfolio grow with automated trading strategies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials" id="testimonials">
        <div className="container">
          <div className="section-title">
            <h2>User Testimonials</h2>
            <p>See what our users are saying about SolHunter</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-content">
                  <p>"{testimonial.content}"</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.avatar}</div>
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq" id="faq">
        <div className="container">
          <div className="section-title">
            <h2>Frequently Asked Questions</h2>
            <p>Everything you need to know about SolHunter</p>
          </div>
          <div className="accordion">
            {faqItems.map((item, index) => (
              <div key={index} className="accordion-item">
                <div className="accordion-header">
                  <h3>{item.question}</h3>
                  <i className="fas fa-chevron-down"></i>
                </div>
                <div className="accordion-content">
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Maximize Your Solana Earnings?</h2>
            <p>Join thousands of users who are already optimizing their crypto investments with SolHunter.</p>
            <WalletMultiButton className="btn btn-primary">
              <i className="fas fa-bolt"></i> Get Started Now
            </WalletMultiButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <h3>SolHunter</h3>
              <p>The advanced dashboard for Solana investors and traders.</p>
            </div>
            <div className="footer-column">
              <h3>Product</h3>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#api">API</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Resources</h3>
              <ul>
                <li><a href="#docs">Documentation</a></li>
                <li><a href="#tutorials">Tutorials</a></li>
                <li><a href="#support">Support</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h3>Connect</h3>
              <div className="social-links">
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-discord"></i></a>
                <a href="#"><i className="fab fa-telegram"></i></a>
              </div>
            </div>
          </div>
          <div className="copyright">
            <p>&copy; 2023 SolHunter. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
