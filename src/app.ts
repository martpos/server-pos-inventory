import cors from 'cors';
import express, { json } from 'express';
import fileupload from 'express-fileupload';
import morgan from 'morgan';
import { FolderRoute, basicProductsRoutes, inventoryRoute } from './apps';
import { about_api_pos, corsConfig, fileuploadConfig } from './data';
import { VerifyAuth } from './middlewares';
import { baseURL } from './utilities';

export const app = express();

//middlewares
app.use(morgan('dev'));
app.use(cors(corsConfig));
app.use(json());
app.use(fileupload(fileuploadConfig));
//routes pos
app.use(baseURL('/inventory'), VerifyAuth, inventoryRoute);
app.use(baseURL('/folder'), VerifyAuth, FolderRoute);
app.use(baseURL('/basicProduct'), VerifyAuth, basicProductsRoutes);
app.use('/', (_req, res) => res.json(about_api_pos));
