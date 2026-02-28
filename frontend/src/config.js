export const TOKEN_ADDRESS = import.meta.env.VITE_TOKEN_ADDRESS;
export const FAUCET_ADDRESS = import.meta.env.VITE_FAUCET_ADDRESS;

export const TOKEN_ABI = [
  "function balanceOf(address) view returns (uint256)"
];

export const FAUCET_ABI = [
  "function requestTokens()",
  "function canClaim(address) view returns (bool)",
  "function remainingAllowance(address) view returns (uint256)"
];
