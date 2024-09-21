//@ts-ignore
import * as express from 'express';

export interface Auth {
  id: string;
  email: string;
  status: 'verified' | 'pending';
  blocked: boolean;
  language: string;
}

declare global {
  namespace Express {
    interface Request {
      auth: Auth;
    }
  }
}
