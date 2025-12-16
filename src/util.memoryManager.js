const { getMyRooms } = require("./configAPI");

/**
 * Clean memory of died creeps
 */
const cleanNonExistingCreeps = () => {
  for (var name in Memory.creeps) {
    if (!Game.creeps[name]) {
      delete Memory.creeps[name];
      console.log("Clearing non-existing creep memory:", name);
    }
  }
};

/**
 * Delete hostile creep record in memory
 */
const clearHostileMemory = () => {
  Memory.hostiles = [];
};

/**
 * Print current CPU Bucket value, if it's full, generate pixel
 */
const cpuBucket = () => {
  const cpu = Game.cpu.bucket;
  console.log("CPU Bucket:", cpu);
  if (cpu == 10000) {
    Game.cpu.generatePixel();
  }
};

/**
 * Print current debug countdown then decrement it
 */
const decrementDebugCountdown = () => {
  if (Memory.debugCountDown > 0) {
    console.log("debug countdown:", Memory.debugCountDown);
    Memory.debugCountDown = Memory.debugCountDown - 1;
  }
};

/**
 * Set up structures caching in memory
 */
const checkMemoryStructures = () => {
  getMyRooms().forEach((roomName) => {
    if (!Memory.structures) Memory.structures = {};
    if (!Memory.structures[roomName]) Memory.structures[roomName] = {};
  });
};

module.exports = {
  run: () => {
    cleanNonExistingCreeps();
    cpuBucket();
    decrementDebugCountdown();
    checkMemoryStructures();
  },
  clearHostileMemory,
};
