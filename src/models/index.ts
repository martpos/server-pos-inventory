import { Request } from "express";

export interface Req extends Request {
  user?: user;
}

export interface user {
  name: string;
  email: string;
  imagen: string;
  account?: string;
  id: string;
}
