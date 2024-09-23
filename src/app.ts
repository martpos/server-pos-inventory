import cors from 'cors';
import express, { json } from 'express';
import fileupload from 'express-fileupload';
import morgan from 'morgan';
import { FolderRoute, basicProductsRoutes, inventoryRoute } from './apps';
import { about_api_pos, corsConfig, fileuploadConfig } from './data';
import { translations, VerifyAuth } from './middlewares';
import { baseURL } from './utilities';

export const app = express();

//middlewares
app.use(morgan('dev'));
app.use(cors(corsConfig));
app.use(json());
app.use(fileupload(fileuploadConfig));
app.use(translations);
//routes pos
app.use(baseURL('/inventory'), VerifyAuth, inventoryRoute);
app.use(baseURL('/folder'), VerifyAuth, FolderRoute);
app.use(baseURL('/basicProduct'), VerifyAuth, basicProductsRoutes);
app.use('/', (req, res) => {
  return res.json({
    lang: req.translations.lang,
    ...about_api_pos,
  });
});
