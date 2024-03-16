import { Router } from "express";
import { CashRegisterStatusMongoRepository as Repository } from "../repository/cashRegisterStatus";
import { CashRegistersStatusUseCase as UseCase } from "../../app/useCaseCashRegisterStatus";
import { CashRegisterStatusController as Controllers } from "../controllers/cashRegisterStatus";

export const CashRegistersStatusRoute = Router();

const MongoRepository = new Repository();
const useCase = new UseCase(MongoRepository);
const { openCashRegister, closedCashRegister } = new Controllers(useCase);

CashRegistersStatusRoute.post("/open", openCashRegister);
CashRegistersStatusRoute.post("/close", closedCashRegister);
