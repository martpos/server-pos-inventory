"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvRoute = void 0;
const express_1 = require("express");
const mongo_1 = require("../repository/mongo");
const use_case_1 = require("../../app/use-case");
const ctrl_1 = require("../controllers/ctrl");
exports.InvRoute = (0, express_1.Router)();
const MongoInventoryRepository = new mongo_1.MongoRepository();
const inventoryUseCase = new use_case_1.InventoryUseCase(MongoInventoryRepository);
const { getInventories, getAInventory, searchInventories, createInventory, updateInventory, deleteInventory, } = new ctrl_1.InventoryController(inventoryUseCase);
const c = "create_by";
const i = "inventory_id";
exports.InvRoute.get(`/get/inventories/:${c}`, getInventories); // query - page
exports.InvRoute.get(`/get/aInventory/:${c}/:${i}`, getAInventory);
exports.InvRoute.get(`/search/inventories/:${c}`, searchInventories); // query - search
exports.InvRoute.post("/createInventory", createInventory);
exports.InvRoute.put("/updateInventory", updateInventory);
exports.InvRoute.delete(`/deleteInventory/:${i}`, deleteInventory);
