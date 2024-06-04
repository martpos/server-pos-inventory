import { CorsOptions } from "cors";

export const corsConfig: CorsOptions = {
  origin: [
    "http://localhost:3000",
    "https://server-pos-inventory.onrender.com",
  ],
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
  allowedHeaders: "Content-Type,Authorization",
};
