const { dismantleStructure } = require("./Creep");
const {
  transferBetween,
  pickupDroppedResources,
  transferResource,
} = require("./CreepResource");
const { getCreep } = require("./squad");
const MODELS = require("./squad.creepModels");
const { recruitCreep } = require("./squad.recruiter");
const {
  storeIsEmpty,
  getUsedCapacity,
  getCapacity,
} = require("./util.resourceManager");
const { getTerminal, getStorage } = require("./util.structureFinder");
const { getById } = require("./utils.game");

const recruitAttackers = (numTroopSquad, assignedRoomName) => {
  let archers = [];
  for (let i in archers) {
    let name = "a" + i;
    archers.push(name);
    // recruitCreep(MODELS.ARCHER, "army", "W35N43", name);
  }
  archers.forEach((n) => sendTo(n, assignedRoomName));
};

const remoteMining = () => {
  let remoteMiners = ["R1", "R2", "R3"];
  let remoteProtectors = ["P1", "P2", "P3", "P4"];
  let remoteResource = getById("5bbcab0f9099fc012e632b2e");

  remoteProtectors.forEach((name) => {
    let creep = getCreep(name);
    if (creep == undefined) {
      // recruitCreep(MODELS.DEFENDER2, "army", "W35N43", name);
    }
  });

  remoteMiners.forEach((name) => {
    let creep = getCreep(name);
    if (creep == undefined) {
      // recruitCreep(MODELS.WORKER_5C, "", "W35N43", name);
    } else {
      if (getUsedCapacity(creep) < 150) {
        if (creep.room.name == "W35N44") {
          pickupDroppedResources(creep);
          // withdrawFromHostileTombstone(creep);
          // withdrawFromFriendlyTombstone(creep);
        }
        // harvestFrom(creep, remoteResource);
      } else {
        transferResource(creep, getStorage(Game.rooms["W35N43"]));
      }
    }
  });
};

const haulerPlan = {
  W35N43: {
    supply: {
      structureType: STRUCTURE_STORAGE,
      resourceType: RESOURCE_ENERGY,
    },
    demand: {
      structureType: STRUCTURE_STORAGE,
      resourceType: RESOURCE_KEANIUM,
    },
  },
  W36N43: {
    supply: {
      structureType: STRUCTURE_STORAGE,
      resourceType: RESOURCE_KEANIUM,
    },
    demand: {
      structureType: STRUCTURE_STORAGE,
      resourceType: RESOURCE_ENERGY,
    },
  },
};

const remoteHauler = (recruit) => {
  let room35 = Game.rooms["W35N43"];
  let room36 = Game.rooms["W36N43"];
  let terminal36 = getTerminal(room36);
  let storage35 = getStorage(room35);
  let storage36 = getStorage(room36);

  let remoteHauler = getCreep("t56");
  if (remoteHauler) {
    if (remoteHauler.room.name == "W36N43" && storeIsEmpty(remoteHauler)) {
      remoteHauler.memory.from = terminal36.id;
      remoteHauler.memory.to = storage35.id;
      remoteHauler.memory.resType = "K";
    }
    if (remoteHauler.room.name == "W35N43" && storeIsEmpty(remoteHauler)) {
      remoteHauler.memory.from = storage35.id;
      remoteHauler.memory.to = storage36.id;
      remoteHauler.memory.resType = "energy";
    }
    console.log(
      remoteHauler.name,
      `(${remoteHauler.ticksToLive})`,
      `transferring ${remoteHauler.memory.resType}`,
      remoteHauler.pos
    );
    transferBetween(
      remoteHauler,
      getById(remoteHauler.memory.from),
      getById(remoteHauler.memory.to),
      remoteHauler.memory.resType
    );
  } else {
    if (recruit) {
      recruitCreep(MODELS.CARRIER_20, "hauler", "W35N43", "t56");
    }
  }
};

/**
 * Assign dismantle team to the given target
 * @param {Creep[]} dismantlers
 * @param {Structure} target
 */
const assignDismantleTeamToTarget = (
  dismantlers,
  target,
  deliveryStructureId
) => {
  dismantlers.forEach((creep) => {
    if (creep && creep.memory.role == "dismantler") {
      if (target == undefined) {
        creep.memory.role = "repairer";
      } else if (getUsedCapacity(creep) < getCapacity(creep)) {
        dismantleStructure(creep, target);
        console.log("dismantling ", target);
      } else {
        let deliveryStructure = deliveryStructureId
          ? getById(deliveryStructureId)
          : getStorage(creep.room);
        transferResource(creep, deliveryStructure);
      }
    }
  });
};

/**
 * Recruit given number of workers and let them dismantle specified targets
 * @param {string[]} targetIds
 * @param {string[]} creepNames
 * @param {string} roomName
 * @param {string} deliveryStructureId
 */
const dismantleJobs = (
  targetIds,
  creepNames,
  roomName,
  deliveryStructureId
) => {
  // dismantle 50 hits / WORK part
  // WORKER_5C: cost 850
  // three workers: 333 ticks to dismantle container, recycle 1250 energy
  // total energy revenue: 1250 - 566 ~= 700
  let dismantlers = [];
  if (!Memory.toDismantle) {
    Memory.toDismantle = [];
  }
  for (let i in targetIds) {
    let targetId = targetIds[i];
    if (!Memory.toDismantle.includes(targetId) && getById(targetId)) {
      Memory.toDismantle.push(targetId);
    }
  }

  // Memory.toDismantle = Memory.toDismantle.filter(targetId => {
  //   let target = getById(targetId);
  //   return target != undefined && target != null;
  // })

  let targets = targetIds
    .map(getById)
    .filter((t) => t != undefined && t != null);
  if (targets.length > 0) {
    creepNames.forEach((name) => {
      let creep = getCreep(name);
      if (creep != undefined) {
        dismantlers.push(creep);
      } else {
        recruitCreep(MODELS.WORKER_20, "dismantler", roomName, name);
      }
    });

    assignDismantleTeamToTarget(dismantlers, targets[0], deliveryStructureId);
  }
};

module.exports = {
  recruitAttackers,
  remoteMining,
  remoteHauler,
  dismantleJobs,
};
