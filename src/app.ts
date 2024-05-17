import cors from "cors";
import express, { Request, Response, json } from "express";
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
import { corsConfig, fileuploadConfig } from "./data";
import { favicon, verifyTokenAuth } from "./middlewares";
import { baseURL } from "./utilities";

export const app = express();

//middlewares
app.use(morgan("dev"));
app.use(cors(corsConfig));
app.use(json());
app.use(fileupload(fileuploadConfig));
app.use(verifyTokenAuth);
//routes
app.get("/favicon.ico", favicon);
app.use(baseURL("/inventory"), inventoryRoute);
app.use(baseURL("/folder"), FolderRoute);
app.use(baseURL("/product"), ProductRoute);
app.use(baseURL("/basicProduct"), basicProductsRoutes);
app.use(baseURL("/cash_register"), CashRegistersRoute);
app.use(baseURL("/cash_register/status"), CashRegistersStatusRoute);
app.use("/", (_req: Request, res: Response) => {
  res.send("Mart Pos - API POS");
});
