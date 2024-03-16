"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashRegistersRoute = void 0;
const express_1 = require("express");
const mongo_1 = require("../repository/mongo");
const use_case_1 = require("../../app/use-case");
const ctrl_1 = require("../controllers/ctrl");
exports.CashRegistersRoute = (0, express_1.Router)();
const MongoRepository = new mongo_1.MongoRepository();
const useCase = new use_case_1.CashRegistersUseCase(MongoRepository);
const { assignInventories, removeInventories, createCashRegisters, getACashRegisters, getCashRegisters, updateCashRegisters, deleteCashRegisters, } = new ctrl_1.CashRegisterController(useCase);
const c = "cash_registers_id";
exports.CashRegistersRoute.get("/get/cashRegisters/:auth", getCashRegisters);
exports.CashRegistersRoute.get(`/get/aCashRegisters/:auth/:${c}`, getACashRegisters); // query - search
exports.CashRegistersRoute.post(`/assignInventories`, assignInventories); // query - page
exports.CashRegistersRoute.post(`/removeInventories`, removeInventories); // query - page
exports.CashRegistersRoute.post(`/createCashRegisters`, createCashRegisters);
exports.CashRegistersRoute.put("/updateCashRegisters", updateCashRegisters);
exports.CashRegistersRoute.delete(`/deleteCashRegisters/:${c}`, deleteCashRegisters);
