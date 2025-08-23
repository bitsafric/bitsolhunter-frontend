// src/pages/WalletProvider.jsx
import React, { useMemo, createContext } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { WalletModalProvider, WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { 
  PhantomWalletAdapter, 
  SolflareWalletAdapter, 
  LedgerWalletAdapter,
  TorusWalletAdapter,
  BackpackWalletAdapter
} from "@solana/wallet-adapter-wallets";
import { clusterApiUrl } from "@solana/web3.js";
import { useSnackbar } from "notistack";
import { ThemeProvider, createTheme } from "@mui/material/styles";

// Default styles
import "@solana/wallet-adapter-react-ui/styles.css";
import "./WalletProvider.css";

// Create wallet context for global access
export const WalletContext = createContext({});

// MUI Dark Theme for wallet UI
const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#4a54e1" },
    background: { default: "#0f123b", paper: "#1a237e" },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },
  },
});

export const WalletContextProvider = ({ children, network = "devnet" }) => {
  const { enqueueSnackbar } = useSnackbar();

  const endpoint = useMemo(() => 
    process.env.REACT_APP_SOLANA_RPC || clusterApiUrl(network), 
    [network]
  );

  const wallets = useMemo(
    () => [
      new PhantomWalletAdapter(),
      new SolflareWalletAdapter(),
      new LedgerWalletAdapter(),
      new TorusWalletAdapter(),
      new BackpackWalletAdapter(),
    ],
    []
  );

  const onError = (error) => {
    console.error("Wallet connection error:", error);
    enqueueSnackbar(error.message || "Wallet connection failed", {
      variant: "error",
      autoHideDuration: 5000,
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <ConnectionProvider endpoint={endpoint}>
        <WalletProvider wallets={wallets} autoConnect onError={onError}>
          <WalletModalProvider>
            <WalletStateWrapper>{children}</WalletStateWrapper>
          </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
    </ThemeProvider>
  );
};

// Wrapper to provide wallet hooks via context
const WalletStateWrapper = ({ children }) => {
  const { publicKey, connected, connect, disconnect, wallet } = useWallet();
  
  return (
    <WalletContext.Provider value={{ publicKey, connected, connect, disconnect, wallet }}>
      {children}
    </WalletContext.Provider>
  );
};

// Custom Connect Wallet Button
export const CustomWalletConnectButton = () => (
  <div className="custom-wallet-button-container">
    <WalletMultiButton className="custom-wallet-button" />
  </div>
);

// Wallet Connection Status Indicator
export const WalletConnectionStatus = () => {
  const { connected, publicKey } = useWallet();

  return (
    <div className="wallet-status-indicator">
      <div className={`status-dot ${connected ? "connected" : "disconnected"}`} />
      <span className="status-text">
        {connected
          ? `${publicKey.toString().slice(0, 4)}...${publicKey.toString().slice(-4)}`
          : "Not Connected"}
      </span>
    </div>
  );
};
