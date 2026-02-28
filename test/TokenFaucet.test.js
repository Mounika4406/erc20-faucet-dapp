const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TokenFaucet", function () {
  let token, faucet;
  let owner, user1, user2;

  const FAUCET_AMOUNT = ethers.parseEther("10");
  const COOLDOWN = 24 * 60 * 60;

  beforeEach(async function () {
    [owner, user1, user2] = await ethers.getSigners();

    // 1️⃣ Deploy Token
    const Token = await ethers.getContractFactory("FaucetToken");
    token = await Token.deploy();

    // 2️⃣ Deploy Faucet with token address
    const Faucet = await ethers.getContractFactory("TokenFaucet");
    faucet = await Faucet.deploy(token.target);

    // 3️⃣ Allow faucet to mint tokens
    await token.setFaucet(faucet.target);
  });

  it("allows a user to claim tokens", async function () {
    await faucet.connect(user1).requestTokens();

    const balance = await token.balanceOf(user1.address);
    expect(balance).to.equal(FAUCET_AMOUNT);
  });

  it("prevents claiming again before cooldown", async function () {
    await faucet.connect(user1).requestTokens();

    await expect(
      faucet.connect(user1).requestTokens()
    ).to.be.revertedWith("Cooldown period not elapsed");
  });

  it("allows claiming after cooldown", async function () {
    await faucet.connect(user1).requestTokens();

    await ethers.provider.send("evm_increaseTime", [COOLDOWN]);
    await ethers.provider.send("evm_mine");

    await faucet.connect(user1).requestTokens();

    const balance = await token.balanceOf(user1.address);
    expect(balance).to.equal(FAUCET_AMOUNT * 2n);
  });

 it("enforces lifetime claim limit", async function () {
  // Claim 10 times = 100 tokens
  for (let i = 0; i < 10; i++) {
    await faucet.connect(user1).requestTokens();
    await ethers.provider.send("evm_increaseTime", [COOLDOWN + 1]);
    await ethers.provider.send("evm_mine");
  }

  // Extra time jump to fully bypass cooldown
  await ethers.provider.send("evm_increaseTime", [COOLDOWN + 1]);
  await ethers.provider.send("evm_mine");

  await expect(
    faucet.connect(user1).requestTokens()
  ).to.be.revertedWith("Lifetime claim limit reached");
});


  it("admin can pause and unpause faucet", async function () {
    await faucet.connect(owner).setPaused(true);

    await expect(
      faucet.connect(user1).requestTokens()
    ).to.be.revertedWith("Faucet is paused");

    await faucet.connect(owner).setPaused(false);
    await faucet.connect(user1).requestTokens();

    const balance = await token.balanceOf(user1.address);
    expect(balance).to.equal(FAUCET_AMOUNT);
  });

  it("different users have independent cooldowns", async function () {
    await faucet.connect(user1).requestTokens();
    await faucet.connect(user2).requestTokens();

    const bal1 = await token.balanceOf(user1.address);
    const bal2 = await token.balanceOf(user2.address);

    expect(bal1).to.equal(FAUCET_AMOUNT);
    expect(bal2).to.equal(FAUCET_AMOUNT);
  });
});
