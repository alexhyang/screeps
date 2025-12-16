const { getMyRooms } = require("./configAPI");

const attack = (creep, enemy) => {
  if (enemy) {
    if (creep.rangedAttack(enemy) == ERR_NOT_IN_RANGE) {
      creep.moveTo(enemy);
    }
  }
};

const heal = (creep) => {
  const targets = creep.room
    .find(FIND_MY_CREEPS, {
      filter: (o) => o.hits < o.hitsMax,
    })
    .sort((a, b) => a.hits - b.hits);
  let target = targets[0];

  if (target) {
    if (creep.heal(target) == ERR_NOT_IN_RANGE) {
      creep.moveTo(target);
    }
  }
};

const deploy = (creep, targetRoomName) => {
  // creep.moveTo(new RoomPosition(14, 15, targetRoomName));
};

module.exports = {
  run: (creep, assignedRoomName = "W37N43") => {
    // attack
    const enemy = creep.pos.findClosestByRange(FIND_HOSTILE_CREEPS, {
      filter: (object) => object.getActiveBodyparts(HEAL) > 0,
    });

    if (enemy) {
      creep.moveTo(new RoomPosition(31, 47, "W37N43"));
      attack(creep, enemy);
      heal(creep);
    }
    heal(creep);
  },
};
