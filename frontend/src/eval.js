import { ethers } from "ethers";
import { FAUCET_ADDRESS, FAUCET_ABI, TOKEN_ADDRESS, TOKEN_ABI } from "./config";

function getProvider() {
  if (!window.ethereum) {
    throw new Error("MetaMask not installed");
  }
  return new ethers.BrowserProvider(window.ethereum);
}

window.__EVAL__ = {
  async connectWallet() {
    const provider = getProvider();
    const accounts = await provider.send("eth_requestAccounts", []);
    return ethers.getAddress(accounts[0]);
  },

  async canClaim(address) {
    const provider = getProvider();

    const faucet = new ethers.Contract(
      ethers.getAddress(FAUCET_ADDRESS),
      FAUCET_ABI,
      provider
    );

    return await faucet.canClaim(ethers.getAddress(address));
  },

  async getRemainingAllowance(address) {
    const provider = getProvider();

    const faucet = new ethers.Contract(
      ethers.getAddress(FAUCET_ADDRESS),
      FAUCET_ABI,
      provider
    );

    const remaining = await faucet.remainingAllowance(
      ethers.getAddress(address)
    );

    return remaining.toString();
  },

  async getBalance(address) {
    const provider = getProvider();

    const token = new ethers.Contract(
      ethers.getAddress(TOKEN_ADDRESS),
      TOKEN_ABI,
      provider
    );

    const balance = await token.balanceOf(
      ethers.getAddress(address)
    );

    return balance.toString();
  },

  async requestTokens() {
    const provider = getProvider();
    const signer = await provider.getSigner();

    const faucet = new ethers.Contract(
      ethers.getAddress(FAUCET_ADDRESS),
      FAUCET_ABI,
      signer
    );

    const tx = await faucet.requestTokens();
    await tx.wait();

    return tx.hash;
  },

  async getContractAddresses() {
    return {
      token: ethers.getAddress(TOKEN_ADDRESS),
      faucet: ethers.getAddress(FAUCET_ADDRESS),
    };
  },
};
