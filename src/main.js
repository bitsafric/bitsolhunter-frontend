// Import the CSS file
import './style.css';

// DOM Elements
const connectWalletBtn = document.getElementById('connectWalletBtn');
const heroSignupBtn = document.getElementById('heroSignupBtn');
const heroLearnBtn = document.getElementById('heroLearnBtn');
const ctaSignupBtn = document.getElementById('ctaSignupBtn');
const walletModal = document.getElementById('walletModal');
const closeModalBtn = document.querySelector('.close-modal');

// Modal functionality
connectWalletBtn.addEventListener('click', () => {
    walletModal.style.display = 'block';
});

closeModalBtn.addEventListener('click', () => {
    walletModal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === walletModal) {
        walletModal.style.display = 'none';
    }
});

// Learn More button functionality
heroLearnBtn.addEventListener('click', () => {
    document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
});

// Add any other JavaScript functionality from your original script
