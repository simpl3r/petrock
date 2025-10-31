const hre = require("hardhat");

async function main() {
  const PetRock = await hre.ethers.getContractFactory("PetRock");
  const petRock = await PetRock.deploy();
  await petRock.waitForDeployment();
  const address = await petRock.getAddress();
  console.log("PetRock deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});