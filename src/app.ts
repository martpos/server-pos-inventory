import express, { Request, Response } from "express";
import cors, { CorsOptions } from "cors";
import {
  inventoryRoute,
  FolderRoute,
  ProductRoute,
  CashRegistersRoute,
  CashRegistersStatusRoute,
} from "./apps";
import { baseURL } from "./utilities";
import { verifyToken } from "./middlewares/verify-token";

export const app = express();

const corsJson: CorsOptions = {
  origin: ["http://localhost:3000", "https://mart-api-system-pos.onrender.com"],
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
  allowedHeaders: "Content-Type,Authorization",
};

app.use(cors(corsJson));
app.use(express.json());
app.use(verifyToken);

app.use(baseURL("/inventory"), inventoryRoute);
app.use(baseURL("/folder"), FolderRoute);
app.use(baseURL("/product"), ProductRoute);
app.use(baseURL("/cash_register"), CashRegistersRoute);
app.use(baseURL("/cash_register/status"), CashRegistersStatusRoute);

app.use("/", (_req: Request, res: Response) => {
  res.send("Mart Pos - API POS");
});
