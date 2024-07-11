/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-namespace */
import * as express from 'express';

declare global {
  namespace Express {
    interface Request {
      user: {
        id: string;
        name: string;
        image: boolean;
        email: string;
      };
      auth: {
        id: string;
        name: string;
        image: boolean;
        email: string;
      };
    }
  }
}
