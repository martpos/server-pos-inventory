import cors from 'cors';
import express, { json } from 'express';
import fileupload from 'express-fileupload';
import morgan from 'morgan';
import { FolderRoute, basicProductsRoutes, inventoryRoute } from './apps';
import { about_api_pos, corsConfig, fileuploadConfig } from './data';
import { VerifyJwtToken } from './middlewares';
import { baseURL } from './utilities';

export const app = express();

//middlewares
app.use(morgan('dev'));
app.use(cors(corsConfig));
app.use(json());
app.use(fileupload(fileuploadConfig));
//routes pos
app.use(baseURL('/inventory'), VerifyJwtToken, inventoryRoute);
app.use(baseURL('/folder'), VerifyJwtToken, FolderRoute);
app.use(baseURL('/basicProduct'), VerifyJwtToken, basicProductsRoutes);
app.use('/', (_req, res) => res.json(about_api_pos));
