import { CorsOptions } from 'cors';

export const corsConfig: CorsOptions = {
  origin: ['http://localhost:3000', 'http://localhost:3001', 'https://pos.mart.lat'],
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
  allowedHeaders: [
    'X-ACCESS_TOKEN',
    'Access-Control-Allow-Origin',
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
