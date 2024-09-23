import { NextFunction, Request, Response } from 'express';
import { Translations } from '../../types';

const allowedLanguage = ['en', 'es'];

export const translations = (req: Request, res: Response, next: NextFunction) => {
  const lang = req.query.lang?.toString() || 'en';

  if (!allowedLanguage.includes(lang)) {
    res.status(400).json({ code: 400, message: 'Invalid language', type: 'translations' });
    return;
  }

  const translations: Translations = require(`../translations/${lang}.json`);
  req.translations = translations;
  next();
};
