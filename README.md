# ERC-20 Faucet DApp with Rate Limiting

## Project Overview
This project is a full-stack Web3 decentralized application that implements an ERC-20 token faucet with strict on-chain enforced rate limits. Users can connect their MetaMask wallet, request tokens from a faucet, and are restricted by cooldown and lifetime limits. All critical logic is enforced on-chain to ensure trustless execution.

The application includes:
- Smart contracts written in Solidity
- Automated tests using Hardhat
- A React + Vite frontend
- Dockerized deployment
- Screenshots and demo evidence
- Evaluation helpers exposed via window.__EVAL__

---

## Features
- ERC-20 compliant token with fixed maximum supply
- Faucet contract with:
  - Fixed claim amount per request
  - Per-user cooldown enforcement
  - Lifetime claim limit per address
  - Admin pause / unpause functionality
- MetaMask wallet integration (EIP-1193)
- Real-time token balance and allowance display
- Clear UI status messages (success, cooldown, errors)
- Automated smart contract tests
- Fully containerized using Docker and Docker Compose
- Evaluation helper functions exposed via window.__EVAL__
- Verified deployment on Sepolia testnet

---

## Deployed Contracts (Sepolia Testnet)

Token Contract  
https://sepolia.etherscan.io/address/0x94c3761917fbfD840C8D64C61260C6f3b034f1b2

Faucet Contract  
https://sepolia.etherscan.io/address/0x4619F64f0b51867A1f9C3e00317778790171302D

---

## Project Structure

erc20-faucet-dapp/
├── contracts/
│   ├── Token.sol
│   ├── TokenFaucet.sol
│   └── test/
│       └── TokenFaucet.test.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── config.js
│   │   └── eval.js
│   ├── public/
│   ├── Dockerfile
│   ├── server.js
│   ├── index.html
│   └── package.json
├── scripts/
│   └── deploy.js
├── screenshots/
│   ├── 01_frontend_loaded.png
│   ├── 02_wallet_connected.png
│   ├── 03_request_tokens_confirm.png
│   ├── 04_tokens_claimed_success.png
│   ├── 05_metamask_transaction_success.png
│   ├── 06_cooldown_active.png
│   ├── 07_docker_running.png
│   └── 08_backend_health.png
├── docker-compose.yml
├── hardhat.config.js
├── .env.example
├── .gitignore
└── README.md

---

## Environment Variables

Create a `.env` file in the root directory (and frontend if required).

Example `.env.example`:

VITE_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY  
VITE_TOKEN_ADDRESS=0xYourTokenAddress  
VITE_FAUCET_ADDRESS=0xYourFaucetAddress  
PRIVATE_KEY=your_wallet_private_key  
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY  

---

## Installation & Setup

### 1. Clone the Repository
git clone https://github.com/VARADASAMEALRAJU/erc20-faucet-dapp.git  
cd erc20-faucet-dapp  

### 2. Install Dependencies
npm install  

### 3. Compile Contracts
npx hardhat compile  

### 4. Run Tests
npx hardhat test  

All tests pass successfully.

---

## Frontend (Local Development)

cd frontend  
npm install  
npm run dev  

Open in browser:
http://localhost:5173

---

## Docker Setup

### Run Entire App with Docker
From project root:

docker compose up --build  

Frontend will be available at:
http://localhost:3000  

Health check endpoint:
http://localhost:3000/health  

---

## Evaluation Interface (window.__EVAL__)

The following evaluation helper functions are exposed globally for instructor verification:

await window.__EVAL__.connectWallet()  
await window.__EVAL__.requestTokens()  
await window.__EVAL__.canClaim(address)  
await window.__EVAL__.getBalance(address)  
await window.__EVAL__.getRemainingAllowance(address)  
await window.__EVAL__.getContractAddresses()  

These functions demonstrate correct on-chain logic enforcement.

---

## Screenshots & Demo Evidence

All required screenshots are available in the `screenshots/` folder:

- Frontend loaded
- Wallet connected
- Token request confirmation
- Tokens claimed successfully
- MetaMask transaction success
- Cooldown active state
- Docker container running
- Backend health check

A demo video link is also included in the submission commit history.

---

## Security Notes
- `.env` files are excluded via `.gitignore`
- Private keys are never committed
- Rate limiting is enforced on-chain, not in UI

---

## Submission Status
✔ Smart contracts implemented  
✔ Tests passing  
✔ Frontend functional  
✔ Dockerized  
✔ Screenshots included  
✔ Evaluation helpers included  
✔ GitHub repository updated  

---

## Author
Sameal Raju Varada  
GitHub: https://github.com/VARADASAMEALRAJU

