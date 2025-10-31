// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PetRock {
    uint256 public constant COOLDOWN = 12 hours;
    mapping(address => uint256) public lastPetTime;
    event Pet(address indexed user, uint256 timestamp);

    function petRock() external {
        uint256 lastTime = lastPetTime[msg.sender];
        require(block.timestamp >= lastTime + COOLDOWN, "Too soon!");
        lastPetTime[msg.sender] = block.timestamp;
        emit Pet(msg.sender, block.timestamp);
    }

    function getLastPetTime(address user) external view returns (uint256) {
        return lastPetTime[user];
    }

    function canPet(address user) external view returns (bool) {
        return block.timestamp >= lastPetTime[user] + COOLDOWN;
    }
}