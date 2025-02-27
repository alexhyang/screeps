const { getById } = require("./utils.game");

/**
 * Find all structures of specified type in the room
 * @param {string} structureType
 * @param {Room} room
 * @returns {Structure[]} an array of structures, or empty array if not found
 */
function getStructures(structureType, room) {
  if (room) {
    return room.find(FIND_STRUCTURES, {
      filter: { structureType: structureType },
    });
  }
  return [];
}

/**
 * Find the spawn with given spawn name
 * @param {string} spawnName
 * @returns {(StructureSpawn|undefined)} the spawn with the given name,
 *    or undefined if not found
 */
const getSpawnByName = (spawnName) => {
  return Game.spawns[spawnName];
};

/**
 * Find all spawns in the given room
 * @param {Room} room
 * @returns {StructureSpawn[]} an array of spawns in the room,
 *    or empty array if not found
 */
const getSpawns = (room) => {
  /** Update spawns in memory */
  const updateSpawns = () => {
    let spawns = getStructures(STRUCTURE_SPAWN, room);
    Memory.structures[room.name].spawns = spawns.map(s => s.id);
  }

  if (!Memory.structures[room.name].spawns) updateSpawns();
  let spawns = Memory.structures[room.name].spawns.map(getById);
  if (spawns.includes(null)) updateSpawns();
  return spawns;
};

/**
 * Find the controller in the given room
 * @param {Room} room
 * @returns {(StructureController|undefined)} the controller in the room,
 *    or undefined if not found
 */
const getController = (room) => {
  if (room) {
    return room.controller;
  }
};

/**
 * Find all containers in the given room
 * @param {Room} room
 * @returns {StructureContainer[]} an array of containers in the room,
 *    or empty array if not found
 */
const getContainers = (room) => {
  /** Update containers in memory */
  const updateContainers = () => {
    let containers = getStructures(STRUCTURE_CONTAINER, room);
    Memory.structures[room.name].containers = containers.map(s => s.id);
  }

  if (!Memory.structures[room.name].containers) updateContainers();
  let containers = Memory.structures[room.name].containers.map(getById);
  if (containers.includes(null)) updateContainers();
  return containers;
};

/**
 * Find the storage in the given room
 * @param {Room} room
 * @returns {(StructureStorage|undefined)} the storage in the room,
 *    or undefined if not found
 */
const getStorage = (room) => {
  if (room) {
    return room.storage;
  }
};

/**
 * Find all towers in the given room
 * @param {Room} room
 * @returns {StructureTower[]} an array of towers in the room,
 *    or empty array if not found
 */
const getTowers = (room) => {
  /** Update towers in memory */
  const updateTowers = () => {
    let towers = getStructures(STRUCTURE_TOWER, room);
    Memory.structures[room.name].towers = towers.map(t => t.id);
  }

  if (!Memory.structures[room.name].towers) updateTowers();

  let towers = Memory.structures[room.name].towers.map(getById);
  if (towers.includes(null)) updateTowers();
  return towers;
};

/** Find all extensions in the given room
 * @param {Room} room
 * @returns {StructureTower[]} an array of extensions in the room,
 *    or empty array if not found
 */
const getExtensions = (room) => {
  /** Update extensions in memory */
  const updateExtensions = () => {
    let extensions = getStructures(STRUCTURE_EXTENSION, room);
    Memory.structures[room.name].extensions = extensions.map(e => e.id);
  }

  if (!Memory.structures[room.name].extensions) updateExtensions();
  let extensions = Memory.structures[room.name].extensions.map(getById);
  if (extensions.includes(null)) updateExtensions();
  return extensions;
};

/** Find all links in the given room
 * @param {Room} room
 * @returns {StructureTower[]} an array of extensions in the room,
 *    or empty array if not found
 */
const getLinks = (room) => {
  return getStructures(STRUCTURE_LINK, room);
};

/** Find all labs in the given room
 * @param {Room} room
 * @returns {StructureLab[]} an array of extensions in the room,
 *    or empty array if not found
 */
const getLabs = (room) => {
  return getStructures(STRUCTURE_LAB, room);
};

/** Find extractor in the given room
 * @param {Room} room
 * @returns {(StructureExtractor|undefined)} the extractor in the room, or
 *    undefined if not found
 */
const getExtractor = (room) => {
  if (!Memory.structures[room.name].extractor) {
    let extractor = getStructures(STRUCTURE_EXTRACTOR, room)[0];
    Memory.structures[room.name].extractor = extractor.id;
    return extractor;
  }

  return getById(Memory.structures[room.name].extractor);
};

/** Find terminal in the given room
 * @param {Room} room
 * @returns {(StructureTerminal|undefined)} the terminal in the room, or
 *    undefined if not found
 */
const getTerminal = (room) => {
  if (!Memory.structures[room.name].terminal) {
    let terminal = getStructures(STRUCTURE_TERMINAL, room)[0];
    Memory.structures[room.name].terminal = terminal.id;
    return terminal;
  }

  return getById(Memory.structures[room.name].terminal);
};

/** Find nuker in the given room
 * @param {Room} room
 * @returns {(StructureNuker|undefined)} the terminal in the room, or
 *    undefined if not found
 */
const getNuker = (room) => {
  return getStructures(STRUCTURE_NUKER, room)[0];
};

/** Find factory in the given room
 * @param {Room} room
 * @returns {(StructureFactory|undefined)} the terminal in the room, or
 *    undefined if not found
 */
const getFactory = (room) => {
  if (!Memory.structures[room.name].factory) {
    let factory = getStructures(STRUCTURE_FACTORY, room)[0];
    Memory.structures[room.name].factory = factory.id;
    return factory;
  }

  return getById(Memory.structures[room.name].factory);
};

/**
  *
  */
const getRamparts = (room) => {
  getStructures(STRUCTURE_RAMPART, room);
}

/**
  * Update Walls and Ramparts cache in memory
  */
const updateWallRamps = (room) => {
  if (room) {
    let wallRamps = room.find(FIND_STRUCTURES, {
      filter: (s) =>
      (s.structureType == STRUCTURE_WALL ||
        s.structureType == STRUCTURE_RAMPART)
    });
    console.log("updating wallramps: ", room.name);
    Memory.structures[room.name].wallRamps = wallRamps.map(s => s.id);
  }
}

/**
 * Find all unhealthy walls and ramparts
 * @param {number} minHealthyHits minimum hits of healthy defenses
 * @param {Room} room search in the given room
 * @returns {StructureDefenses[]} an array of unhealthy walls and ramparts,
 *    or empty array if not found
 */
const getUnhealthyDefenses = (minHealthyHits, room) => {
  if (!Memory.structures[room.name].wallRamps) updateWallRamps(room);
  let wallRamps = Memory.structures[room.name].wallRamps.map(getById);
  if (Game.time % 28800 == 0 || wallRamps.includes(null)) updateWallRamps(room);

  return wallRamps.filter(s => s.hits < minHealthyHits);
};

/**
 * Find all healthy walls and ramparts
 * @param {number} minHealthyHits minimum hits of healthy defenses
 * @param {Room} room search in the given room
 * @returns {StructureDefenses[]} an array of healthy walls and ramparts,
 *    or empty array if not found
 */
const getHealthyDefenses = (minHealthyHits, room) => {
  if (!Memory.structures[room.name].wallRamps) updateWallRamps(room);
  let wallRamps = Memory.structures[room.name].wallRamps.map(getById);
  if (Game.time % 28800 == 0 || wallRamps.includes(null)) updateWallRamps(room);

  return wallRamps.filter(s => s.hits >= minHealthyHits);
};

/**
 * Find all damaged/decayed structures for repair
 * @param {Room} room
 * @param {string} structureType
 * @returns {Structure[]} an array of decayed structures,
 *    or empty array if not found
 */
const getDamagedStructures = (room, structureType) => {
  if (room) {
    let targets = room.find(FIND_STRUCTURES, {
      filter: (structure) =>
        structure.structureType == structureType &&
        structure.hits < structure.hitsMax,
    });
    return targets;
  }
  return [];
};

module.exports = {
  getStructures,
  getSpawnByName,
  getSpawns,
  getExtensions,
  getController,
  getStorage,
  getContainers,
  getTowers,
  getLinks,
  getLabs,
  getExtractor,
  getTerminal,
  getNuker,
  getFactory,
  getUnhealthyDefenses,
  getHealthyDefenses,
  getDamagedStructures,
};
