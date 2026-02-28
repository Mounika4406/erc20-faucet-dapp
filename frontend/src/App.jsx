import "./eval";
import { useEffect, useState } from "react";
import { ethers } from "ethers";
import { FAUCET_ADDRESS, FAUCET_ABI, TOKEN_ADDRESS, TOKEN_ABI } from "./config";

function App() {
  const [account, setAccount] = useState(null);
  const [status, setStatus] = useState("");
  const [balance, setBalance] = useState("0");
  const [remaining, setRemaining] = useState("0");
  const [canUserClaim, setCanUserClaim] = useState(false);
  const [loading, setLoading] = useState(false);

  /* ---------------- PROVIDER HELPERS ---------------- */
  const getProvider = () => {
    if (!window.ethereum) throw new Error("Wallet not found");
    return new ethers.BrowserProvider(window.ethereum);
  };

  const getSigner = async () => {
    const provider = getProvider();
    return await provider.getSigner();
  };

  const getTokenContract = async (signerOrProvider) =>
    new ethers.Contract(TOKEN_ADDRESS, TOKEN_ABI, signerOrProvider);

  const getFaucetContract = async (signerOrProvider) =>
    new ethers.Contract(FAUCET_ADDRESS, FAUCET_ABI, signerOrProvider);

  /* ---------------- DATA FETCHERS ---------------- */
  async function refreshUserData(user) {
    const provider = getProvider();
    const token = await getTokenContract(provider);
    const faucet = await getFaucetContract(provider);

    const bal = await token.balanceOf(user);
    const remainingAllowance = await faucet.remainingAllowance(user);
    const eligible = await faucet.canClaim(user);

    setBalance(ethers.formatEther(bal));
    setRemaining(ethers.formatEther(remainingAllowance));
    setCanUserClaim(eligible);
  }

  /* ---------------- WALLET ---------------- */
  async function connectWallet() {
    const provider = getProvider();
    const accounts = await provider.send("eth_requestAccounts", []);
    setAccount(accounts[0]);
    await refreshUserData(accounts[0]);
    return accounts[0]; // REQUIRED for __EVAL__
  }

  /* ---------------- CLAIM ---------------- */
  async function requestTokens() {
    try {
      setLoading(true);
      setStatus("⏳ Sending transaction...");

      const signer = await getSigner();
      const faucet = await getFaucetContract(signer);

      const tx = await faucet.requestTokens();
      await tx.wait();

      setStatus("✅ Tokens claimed successfully!");
      await refreshUserData(account);

      return tx.hash; // REQUIRED for __EVAL__
    } catch (err) {
      const reason = err?.reason || err?.message || "Transaction failed";
      setStatus("❌ " + reason);
      throw new Error(reason); // REQUIRED
    } finally {
      setLoading(false);
    }
  }

  /* ---------------- UI ---------------- */
  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>🚰 ERC20 Faucet DApp</h1>

      {!account ? (
        <button onClick={connectWallet}>Connect MetaMask</button>
      ) : (
        <>
          <p><b>Connected:</b> {account}</p>
          <p><b>Token Balance:</b> {balance} FAUCET</p>
          <p><b>Remaining Allowance:</b> {remaining} FAUCET</p>
          <p>
            <b>Status:</b>{" "}
            {canUserClaim ? "✅ Ready to claim" : "⏳ Cooldown active"}
          </p>

          <button onClick={requestTokens} disabled={!canUserClaim || loading}>
            {loading ? "Claiming..." : "Request Tokens"}
          </button>
        </>
      )}

      <p>{status}</p>
    </div>
  );
}

/* =====================================================
   🔥 PARTNR EVALUATION INTERFACE (MANDATORY)
===================================================== */
window.__EVAL__ = {
  connectWallet: async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    return accounts[0];
  },

  requestTokens: async () => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const faucet = new ethers.Contract(
      FAUCET_ADDRESS,
      FAUCET_ABI,
      signer
    );
    const tx = await faucet.requestTokens();
    await tx.wait();
    return tx.hash;
  },

  getBalance: async (address) => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const token = new ethers.Contract(
      TOKEN_ADDRESS,
      TOKEN_ABI,
      provider
    );
    const bal = await token.balanceOf(address);
    return bal.toString(); // MUST BE STRING
  },

  canClaim: async (address) => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const faucet = new ethers.Contract(
      FAUCET_ADDRESS,
      FAUCET_ABI,
      provider
    );
    return await faucet.canClaim(address);
  },

  getRemainingAllowance: async (address) => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const faucet = new ethers.Contract(
      FAUCET_ADDRESS,
      FAUCET_ABI,
      provider
    );
    const remaining = await faucet.remainingAllowance(address);
    return remaining.toString(); // MUST BE STRING
  },

  getContractAddresses: async () => ({
    token: TOKEN_ADDRESS,
    faucet: FAUCET_ADDRESS,
  }),
};

export default App;
