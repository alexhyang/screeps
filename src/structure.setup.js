const { transferBetween } = require("./CreepResource");
const { getRoomMineralType, getRoomCommodityType } = require("./Room");
const { getCreep } = require("./squad");
const MODELS = require("./squad.creepModels");
const { recruitCreep } = require("./squad.recruiter");
const {
  getUsedCapacity,
  storeHasSpace,
  storeHasResource,
  storeIsEmpty,
} = require("./util.resourceManager");
const {
  getTerminal,
  getFactory,
  getStorage,
} = require("./util.structureFinder");
const { getById, getRoom } = require("./utils.game");

const W36N43 = "W36N43";
const W35N43 = "W35N43";
const W34N43 = "W34N43";
const W38N43 = "W38N43";
const W37N43 = "W37N43";

const getLink = (x, y, roomName) => {
  return Game.rooms[roomName].lookForAt(LOOK_STRUCTURES, x, y)[0];
};

/**
 * Set up links in my rooms
 */
const setUpLinks = () => {
  const link34_0 = getLink(43, 15, W34N43);
  const link34_1 = getLink(23, 21, W34N43);
  const link34_to = getLink(25, 7, W34N43);
  if (storeHasResource(link34_0, 150) && storeHasSpace(link34_to, 150)) {
    link34_0.transferEnergy(link34_to);
  }
  if (storeHasResource(link34_0, 150) && storeHasSpace(link34_1, 150)) {
    link34_0.transferEnergy(link34_1);
  }
  // TODO: returns null, fix it. Link is not a general purpose storage
  // myLink.store.getUsedCapacity() returns null
  console.log(
    "structure.setup.setUpLinks()",
    link34_to.store.getUsedCapacity("energy"),
    getUsedCapacity(link34_to)
  );
  if (storeHasResource(link34_1, 300) && getUsedCapacity(link34_to) < 350) {
    link34_1.transferEnergy(link34_to);
  }

  const link36_0 = getLink(43, 5, W36N43);
  const link36_1 = getLink(38, 16, W36N43);
  const link36_2 = getLink(33, 34, W36N43);
  if (storeHasSpace(link36_1, 200)) {
    link36_0.transferEnergy(link36_1);
  }
  if (storeHasSpace(link36_2, 400)) {
    link36_1.transferEnergy(link36_2);
  }

  const link37_0 = getLink(27, 28, W37N43);
  const link37_1 = getLink(24, 10, W37N43);
  const link37_2 = getLink(18, 5, W37N43);
  if (storeHasSpace(link37_1, 200)) {
    link37_2.transferEnergy(link37_1);
  }
  if (storeHasSpace(link37_0, 300)) {
    link37_1.transferEnergy(link37_0);
  }

  const link38From = getLink(47, 12, W38N43);
  const link38To = getLink(25, 19, W38N43);
  if (storeHasSpace(link38To, 300)) {
    link38From.transferEnergy(link38To);
  }
};

/**
 * Fill energy from a terminal to another terminal to the given amount
 * @param {StructureTerminal} from
 * @param {StructureTerminal} to
 * @param {number} fillToAmount
 */
const sendEnergy = (
  from,
  to,
  fillToAmount = 30000,
  amountPerTransfer = 5000
) => {
  if (
    from &&
    from.cooldown == 0 &&
    to &&
    getUsedCapacity(to) < fillToAmount &&
    storeHasResource(from, amountPerTransfer * 1.5)
  ) {
    console.log(
      "structure.setup.sendEnergy()",
      from.room.name,
      to.room.name,
      from.send(RESOURCE_ENERGY, amountPerTransfer, to.room.name)
    );
  }
};

/**
 *
 */
const balanceEnergyAmongRooms = () => {};

/**
 * Set up terminals in my rooms
 */
const setUpTerminals = () => {
  let room35 = getRoom(W35N43);
  let room36 = getRoom(W36N43);
  let room34 = getRoom(W34N43);
  let room38 = getRoom(W38N43);
  let room37 = getRoom(W37N43);

  let terminal35 = getTerminal(room35);
  let terminal36 = getTerminal(room36);
  let terminal34 = getTerminal(room34);
  let terminal38 = getTerminal(room38);
  let terminal37 = getTerminal(room37);

  let storage35 = getStorage(room35);
  let storage36 = getStorage(room36);
  let storage34 = getStorage(room34);
  let storage38 = getStorage(room38);
  let storage37 = getStorage(room37);

  const STORAGE_MIN_TERMINAL = 100000;
  const STORAGE_MIN_HARVESTER = 100000;

  if (
    storeHasResource(storage34, STORAGE_MIN_HARVESTER) &&
    !storeHasResource(storage36, STORAGE_MIN_HARVESTER - 1000)
  ) {
    if (storeHasResource(storage34, STORAGE_MIN_TERMINAL))
      sendEnergy(terminal34, terminal36, 70000);
  }

  if (
    storeHasResource(storage38, STORAGE_MIN_TERMINAL) &&
    !storeHasResource(storage37, STORAGE_MIN_HARVESTER - 1000)
  ) {
    sendEnergy(terminal38, terminal37);
  }
};

const setUpLabs = () => {
  let lab350 = getById("668c3165de4c6f7be357f862");
  let lab350x = getById("668a46d443f11ebccb5d309a");
  let lab350y = getById("668aab54cb336b29e70d629e");
  lab350.runReaction(lab350x, lab350y);

  let lab351 = getById("66c27dc9a0f6f601b170e41a");
  let lab352 = getById("66ac1ccbd8ddf9ff5e7e6d00");

  lab352.runReaction(lab350, lab351);
};

// const runFactory = (roomName, ingredientType) => {
//   ingredientType =
//     ingredientType == undefined ? getRoomMineralType(roomName) : ingredientType;
//   let commodityType = getRoomCommodityType(ingredientType);
//   let room = getRoom(roomName);
//   let factory = getFactory(room);
//   factory.produce(commodityType);
// };

/**
 * Run mineral production in specified room from mineral in room to its
 *    commodities
 * @param {string} roomName
 * @param {string} creepName
 * @param {string} ingredientType if undefined (default value), production will
 *    produce commodities of room mineral type
 */
const runMineralProduction = (
  roomName,
  creepName,
  ingredientType = undefined
) => {
  creepName = creepName == undefined ? roomName.toLowerCase() : creepName;
  ingredientType =
    ingredientType == undefined ? getRoomMineralType(roomName) : ingredientType;
  let commodityType = getRoomCommodityType(ingredientType);
  let hauler = getCreep(creepName);
  let room = getRoom(roomName);
  let factory = getFactory(room);
  factory.produce(commodityType);

  let terminal = getTerminal(room);
  let storage = getStorage(room);

  if (!hauler) {
    let mineral = getRoom(roomName).find(FIND_MINERALS)[0];
    if (Game.time % 12000 == 0 && mineral.mineralAmount > 0) {
      recruitCreep(MODELS.CARRIER_10, "hauler", roomName, creepName);
    }
    return;
  }

  if (hauler.memory.role != "hauler") {
    return;
  }

  let mineralSource = storeHasResource(terminal, undefined, ingredientType)
    ? terminal
    : storage;

  const shouldDeliveryIngredient =
    !storeHasResource(factory, 20000, ingredientType) &&
    storeHasResource(mineralSource, 500, ingredientType);

  const shouldDeliveryEnergy =
    !storeHasResource(factory, 20000) && storeHasResource(storage, 500);

  const shouldDeliveryCommodity =
    storeHasResource(factory, undefined, commodityType) ||
    storeHasResource(hauler, undefined, commodityType);

  if (storeIsEmpty(hauler)) {
    if (shouldDeliveryIngredient) {
      hauler.memory.delivery = "ingredient";
    }
    if (shouldDeliveryEnergy) {
      hauler.memory.delivery = "energy";
    }
  }

  if (
    hauler.memory.delivery == "energy" &&
    shouldDeliveryEnergy &&
    storeHasSpace(factory, 5000)
  ) {
    hauler.say("energy");
    transferBetween(hauler, storage, factory);
  } else if (
    hauler.memory.delivery == "ingredient" &&
    shouldDeliveryIngredient &&
    storeHasSpace(factory, 5000)
  ) {
    hauler.say("m");
    transferBetween(hauler, mineralSource, factory, ingredientType);
  } else {
    transferBetween(hauler, "", factory, ingredientType);
    transferBetween(hauler, "", factory, RESOURCE_ENERGY);
    hauler.say("idle");
  }

  if (shouldDeliveryCommodity) {
    hauler.say("c");
    if (storeHasSpace(terminal, 3000)) {
      transferBetween(hauler, factory, terminal, commodityType);
    } else if (storeHasSpace(storage, 5000)) {
      transferBetween(hauler, factory, storage, commodityType);
    } else {
    }
  }

  if (
    storeHasResource(storage, 80000, commodityType) &&
    !storeHasResource(terminal, 200000, commodityType)
  ) {
    transferBetween(hauler, storage, terminal, commodityType);
  }
};

/**
 * Set up factories to produce commodities from room mineral
 */
const setUpFactories = () => {
  runMineralProduction("W35N43", "t35");
  runMineralProduction("W34N43", "t34");
  runMineralProduction("W36N43", "t36");
  runMineralProduction("W38N43", "t38");
  runMineralProduction("W37N43", "t37");
};

module.exports = {
  run: function () {
    setUpLinks();
    setUpTerminals();
    setUpFactories();
    setUpLabs();
  },
  runMineralProduction,
};
