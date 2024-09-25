import cors from 'cors';
import express, { json } from 'express';
import fileupload from 'express-fileupload';
import morgan from 'morgan';
import { FolderRoute, basicProductsRoutes, inventoryRoute, ProductStandardRoute } from './apps';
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
app.use(baseURL('/product-standards'), VerifyAuth, ProductStandardRoute);
app.use('/', (req, res) => {
  return res.json({
    ...about_api_pos,
    lang: `${req.lang} (${req.translations.lang})`,
    app: about_api_pos.app + `/${req.lang}`,
  });
});
