const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  // 1️⃣ Deploy Token
  const Token = await hre.ethers.getContractFactory("FaucetToken");
  const token = await Token.deploy();
  await token.waitForDeployment();

  console.log("Token deployed to:", token.target);

  // 2️⃣ Deploy Faucet
  const Faucet = await hre.ethers.getContractFactory("TokenFaucet");
  const faucet = await Faucet.deploy(token.target);
  await faucet.waitForDeployment();

  console.log("Faucet deployed to:", faucet.target);

  // 3️⃣ Set faucet as minter
  const tx = await token.setFaucet(faucet.target);
  await tx.wait();

  console.log("Faucet authorized to mint tokens");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
