import { Router } from "express";
import { MongoRepository as Repository } from "../repository/mongo";
import { InventoryUseCase as UseCase } from "../../app/use-case";
import { InventoryController as Controllers } from "../controllers/ctrl";

export const inventoryRoute = Router();

const MongoInventoryRepository = new Repository();
const inventoryUseCase = new UseCase(MongoInventoryRepository);
const {
  getInventories,
  getAInventory,
  searchInventories,
  createInventory,
  updateInventory,
  deleteInventory,
} = new Controllers(inventoryUseCase);

inventoryRoute.get("/inventories", getInventories);
inventoryRoute.get("/inventory/:id", getAInventory);
inventoryRoute.post("/inventory", createInventory);
inventoryRoute.put("/inventory/:id", updateInventory);
inventoryRoute.delete("/inventory/:id", deleteInventory);

inventoryRoute.get("/search/inventories", searchInventories);
