import { Router } from "express";
import { MongoRepository as Repository } from "../repository/mongo";
import { InventoryUseCase as UseCase } from "../../app/use-case";
import { InventoryController as Controllers } from "../controllers/ctrl";

export const InvRoute = Router();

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

const c = "create_by";
const i = "inventory_id";

InvRoute.get(`/get/inventories/:${c}`, getInventories); // query - page
InvRoute.get(`/get/aInventory/:${c}/:${i}`, getAInventory);
InvRoute.get(`/search/inventories/:${c}`, searchInventories); // query - search
InvRoute.post("/createInventory", createInventory);
InvRoute.put("/updateInventory", updateInventory);
InvRoute.delete(`/deleteInventory/:${i}`, deleteInventory);
