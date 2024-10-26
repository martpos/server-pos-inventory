import { CorsOptions } from 'cors';

export const corsConfig: CorsOptions = {
  origin: [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:4203',
    'https://pos.mart.lat',
    'https://pos-cash-register.api.mart.lat',
  ],
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
  allowedHeaders: [
    'X-ACCESS_TOKEN',
    'Authorization',
    'Origin',
    'x-requested-with',
    'Content-Type',
    'Content-Range',
    'Content-Disposition',
    'Content-Description',
  ],
  preflightContinue: false,
};
