import cors, { CorsOptions } from "cors";
import express, { Request, Response } from "express";
import fileupload from "express-fileupload";
import morgan from "morgan";
import {
  CashRegistersRoute,
  CashRegistersStatusRoute,
  FolderRoute,
  ProductRoute,
  inventoryRoute,
} from "./apps";
import { favicon } from "./middlewares";
import { verifyToken } from "./middlewares/verify-token";
import { baseURL } from "./utilities";

export const app = express();

const corsJson: CorsOptions = {
  origin: ["http://localhost:3000", "https://mart-api-system-pos.onrender.com"],
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
  allowedHeaders: "Content-Type,Authorization",
};

//middlewares
app.use(morgan("dev"));
app.use(cors(corsJson));
app.use(express.json());
app.use(fileupload());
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
