// import { decode } from "next-auth/jwt";
import { Response, NextFunction } from "express";
import * as dotenv from "dotenv";
import { Req } from "../models";

dotenv.config();

export const verifyToken = async (
  req: Req,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization;
  const secretKey = process.env.SECRET_KEY_TOKEN as string;
  console.log(token, secretKey);
  // const decoded = await decode({
  //   token: token,
  //   secret: secretKey,
  // });
  // if (decoded === null) {
  // }
  // req.user = decoded.user as user;
  res.json({ message: "No session token" });
  return;
  next();
};
