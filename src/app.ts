import cors from "cors";
import fileupload from "express-fileupload";
import morgan from "morgan";
import express, { Request, Response, json } from "express";
import { corsConfig, fileuploadConfig } from "./data";
import { favicon } from "./middlewares";
import { verifyToken } from "./middlewares/verify-token";
import { baseURL } from "./utilities";
import {
  CashRegistersRoute,
  CashRegistersStatusRoute,
  FolderRoute,
  ProductRoute,
  inventoryRoute,
} from "./apps";

export const app = express();

//middlewares
app.use(morgan("dev"));
app.use(cors(corsConfig));
app.use(json());
app.use(fileupload(fileuploadConfig));
app.use(verifyToken);
//routes
app.get("/favicon.ico", favicon);
app.use(baseURL("/inventory"), inventoryRoute);
app.use(baseURL("/folder"), FolderRoute);
app.use(baseURL("/product"), ProductRoute);
app.use(baseURL("/cash_register"), CashRegistersRoute);
app.use(baseURL("/cash_register/status"), CashRegistersStatusRoute);
app.use("/", (_req: Request, res: Response) => {
  res.send("Mart Pos - API POS");
});
