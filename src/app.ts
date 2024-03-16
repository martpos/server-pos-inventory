import express, { Request, Response } from "express";
import cors, { CorsOptions } from "cors";
import {
  InvRoute,
  FolderRoute,
  ProductRoute,
  CashRegistersRoute,
  CashRegistersStatusRoute,
} from "./apps";

type name = "fo" | "in" | "pr" | "cr";

function endpoint(name: name) {
  const entry_point = "/api/pos/v1";
  if (name === "fo") {
    return `${entry_point}/folder`;
  }
  if (name === "cr") {
    return `${entry_point}/cash_registers`;
  }
  if (name === "in") {
    return `${entry_point}/inventory`;
  }
  if (name === "pr") {
    return `${entry_point}/product`;
  } else {
    return entry_point;
  }
}

export const app = express();

const corsConfig: CorsOptions = {
  origin: "*",
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
};

//MIDDLEWARES
app.use(cors(corsConfig));
app.use(express.json());

//ROUTES

app.use(endpoint("fo"), FolderRoute);
app.use(endpoint("in"), InvRoute);
app.use(endpoint("pr"), ProductRoute);
app.use(endpoint("cr"), CashRegistersRoute);
app.use(endpoint("cr") + "/status", CashRegistersStatusRoute);
app.use("/", (_req: Request, res: Response) => {
  res.send("Mart Pos - API POS");
});
