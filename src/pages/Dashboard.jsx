// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "font-awesome/css/font-awesome.min.css";
import Chart from "chart.js/auto";
import "../Dashboard.css";
import { WalletContextProvider, CustomWalletConnectButton, WalletConnectionStatus } from "./WalletProvider";

export default function DashboardContent() {
  const [logs, setLogs] = useState([
    "[12:30:45] Bot initialized",
    "[12:31:02] Connected to Solana network",
    "[12:31:05] Wallet balance: 15.24 SOL",
    "[12:31:10] Risk settings loaded",
    "[12:31:15] Bot stopped - ready to start",
  ]);
  const [status, setStatus] = useState("Stopped");
  const [chart, setChart] = useState(null);

  const addLog = (msg) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, `[${timestamp}] ${msg}`]);
  };

  const startBot = () => {
    setStatus("Running");
    addLog("Bot started successfully");
  };

  const stopBot = () => {
    setStatus("Stopped");
    addLog("Bot stopped");
  };

  // ChartJS
  useEffect(() => {
    if (!chart) {
      const ctx = document.getElementById("balanceChart");
      if (ctx) {
        const newChart = new Chart(ctx, {
          type: "line",
          data: {
            labels: ["Jun 1","Jun 3","Jun 5","Jun 7","Jun 9","Jun 11","Jun 13","Jun 15"],
            datasets: [{
              label: "Portfolio Balance (SOL)",
              data: [12.5, 13.2, 14.8, 15.3, 16.1, 15.7, 15.2, 15.24],
              borderColor: "#0d6efd",
              backgroundColor: "rgba(13,110,253,0.1)",
              tension: 0.3,
              fill: true,
            }]
          },
          options: {
            responsive: true,
            plugins: { legend: { position: "top" } },
            scales: {
              y: { beginAtZero: false, grid: { color: "rgba(255,255,255,0.1)" } },
              x: { grid: { color: "rgba(255,255,255,0.1)" } },
            },
          },
        });
        setChart(newChart);
      }
    }
  }, [chart]);

  return (
    <div className="wallet-gate">
      {/* Wallet connect section */}
      <div className="d-flex flex-column justify-content-center align-items-center text-center vh-100">
        <div className="wallet-gate-logo mb-3">
          <i className="fas fa-chart-line fa-2x text-primary"></i>
        </div>
        <h2 className="mb-3">Connect Your Wallet</h2>
        <p className="text-muted mb-4">
          Connect your wallet to access the Bitsafric Trading Bot Dashboard
        </p>
        <CustomWalletConnectButton />
        <WalletConnectionStatus />
      </div>

      {/* Dashboard content */}
      <div id="dashboard" style={{ display: 'none' }}>
        <header className="page-header">
          <div className="container-fluid d-flex justify-content-between">
            <span className="brand h4">Bitsafric • Trading Bot Dashboard</span>
          </div>
        </header>

        <main className="container-fluid dashboard py-3">
          <div className="row">
            {/* Bot Controls */}
            <div className="col-md-6">
              <div className="card mb-3">
                <div className="card-header d-flex justify-content-between">
                  <span>Bot Controls</span>
                  <span>
                    <span className={`status-dot ${status === "Running" ? "running" : "stopped"}`}></span>
                    {status}
                  </span>
                </div>
                <div className="card-body">
                  <div className="d-flex gap-2 mb-3">
                    <button className="btn btn-success" onClick={startBot}>
                      Start Bot
                    </button>
                    <button className="btn btn-danger" onClick={stopBot}>
                      Stop Bot
                    </button>
                  </div>
                  <div className="session-log">
                    {logs.map((l, i) => (
                      <div key={i} className="log-entry">{l}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="col-md-6">
              <div className="card mb-3">
                <div className="card-header">PnL & Growth</div>
                <div className="card-body">
                  <canvas id="balanceChart" height="200"></canvas>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// Wrap Dashboard with WalletContextProvider
export default function Dashboard() {
  return (
    <WalletContextProvider>
      <DashboardContent />
    </WalletContextProvider>
  );
}
