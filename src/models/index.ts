import { Request, Response } from 'express';

export interface Req extends Request {
  user?: user;
  auth?: Auth | null;
  files?: any;
}

export interface Res extends Response {}

export interface user {
  name: string;
  email: string;
  imagen: string;
  account?: string;
  id: string;
}
export interface Auth {
  name: string;
  email: string;
  imagen: string;
  account?: string;
  id: string;
}
