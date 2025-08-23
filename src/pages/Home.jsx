// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import { CustomWalletConnectButton, WalletConnectionStatus } from "./WalletProvider";

const Home = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center">
      
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20 w-full max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          From Seed Capital to Serum
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl">
          Your gateway to Solana-based job opportunities and seamless crypto payments. 
          Connect, earn, and grow in the Web3 ecosystem.
        </p>

        {/* Wallet Connect + Get Started */}
        <div className="mt-8 flex flex-col md:flex-row gap-4 items-center">
          <CustomWalletConnectButton />
          <WalletConnectionStatus />
          <Link
            to="/register"
            className="px-8 py-3 border border-blue-600 text-blue-600 rounded-full hover:bg-blue-700 hover:text-white transition flex items-center justify-center"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-20 bg-gray-800 w-full">
        <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-gray-700 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">Smart Detection</h3>
            <p className="text-gray-300">
              Automatically detect promising Solana tokens with advanced filters.
            </p>
          </div>
          <div className="p-6 bg-gray-700 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">Risk Management</h3>
            <p className="text-gray-300">
              Trade safely with capital limits, liquidity checks, and whale monitoring.
            </p>
          </div>
          <div className="p-6 bg-gray-700 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">Growth Tracking</h3>
            <p className="text-gray-300">
              Track your compounding growth and portfolio PnL with real-time charts.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
