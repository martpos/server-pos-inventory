import cors from 'cors';
import express, { json } from 'express';
import fileupload from 'express-fileupload';
import morgan from 'morgan';
import { FolderRoute, InventoryRoute, ProductStandardRoute } from './apps';
import { about_api_pos } from './data';
import { translations, VerifyAuth } from './middlewares';
import { baseURL } from './utilities';
import { corsConfig, fileuploadConfig } from './config';

export const app = express();

//middlewares
app.use(morgan('dev'));
app.use(cors(corsConfig));
app.use(json());
app.use(fileupload(fileuploadConfig));
app.use(translations);

//routes pos
app.use(baseURL('/inventory'), VerifyAuth, InventoryRoute);
app.use(baseURL('/folder'), VerifyAuth, FolderRoute);
app.use(baseURL('/product-standards'), VerifyAuth, ProductStandardRoute);
app.use('/', (req, res) => {
  return res.json({
    ...about_api_pos,
    lang: `${req.lang} (${req.translations.lang})`,
    app: about_api_pos.app + `/${req.lang}`,
  });
});
