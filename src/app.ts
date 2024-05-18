import cors from "cors";
import express, { json } from "express";
import fileupload from "express-fileupload";
import morgan from "morgan";
import {
  CashRegistersRoute,
  CashRegistersStatusRoute,
  FolderRoute,
  ProductRoute,
  basicProductsRoutes,
  inventoryRoute,
} from "./apps";
import { about_api_pos, corsConfig, fileuploadConfig } from "./data";
import { favicon, verifyTokenAuth } from "./middlewares";
import { baseURL } from "./utilities";

export const app = express();

//middlewares
app.use(morgan("dev"));
app.use(cors(corsConfig));
app.use(json());
app.use(fileupload(fileuploadConfig));
//routes pos
app.get("/favicon.ico", favicon);
app.use(baseURL("/inventory"), verifyTokenAuth, inventoryRoute);
app.use(baseURL("/folder"), verifyTokenAuth, FolderRoute);
app.use(baseURL("/product"), verifyTokenAuth, ProductRoute);
app.use(baseURL("/cash_register"), CashRegistersRoute);
app.use(baseURL("/cash_register/status"), CashRegistersStatusRoute);
app.use(baseURL("/basicProduct"), verifyTokenAuth, basicProductsRoutes);
app.use("/", (_req, res) => res.json(about_api_pos));
