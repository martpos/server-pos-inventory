import { Router } from "express";
import { MongoRepository as Repository } from "../repository/mongo";
import { CashRegistersUseCase as UseCase } from "../../app/use-case";
import { CashRegisterController as Controllers } from "../controllers/ctrl";

export const CashRegistersRoute = Router();

const MongoRepository = new Repository();
const useCase = new UseCase(MongoRepository);
const {
  assignInventories,
  removeInventories,
  createCashRegisters,
  getACashRegisters,
  getCashRegisters,
  updateCashRegisters,
  deleteCashRegisters,
} = new Controllers(useCase);

const c = "cash_registers_id";

CashRegistersRoute.get("/get/cashRegisters/:auth", getCashRegisters);
CashRegistersRoute.get(`/get/aCashRegisters/:auth/:${c}`, getACashRegisters); // query - search
CashRegistersRoute.post(`/assignInventories`, assignInventories); // query - page
CashRegistersRoute.post(`/removeInventories`, removeInventories); // query - page
CashRegistersRoute.post(`/createCashRegisters`, createCashRegisters);
CashRegistersRoute.put("/updateCashRegisters", updateCashRegisters);
CashRegistersRoute.delete(`/deleteCashRegisters/:${c}`, deleteCashRegisters);
