import { NextFunction, Request, Response } from 'express';
import { Translations } from '../../types';

const allowedLanguage = ['en', 'es'];

const invalidLang = { code: 400, message: 'Invalid language', type: 'translations' };
const errorTranslations = { code: 500, message: 'Error get translations', type: 'translations' };

export const translations = async (req: Request, res: Response, next: NextFunction) => {
  const lang = req.query.lang?.toString() || 'en';

  if (!allowedLanguage.includes(lang)) {
    return res.status(400).json({ ...invalidLang, allowed_language: allowedLanguage });
  }

  try {
    const translations: Translations = await import(`../translations/${lang}.json`);
    req.lang = lang;
    req.translations = translations;
    next();
  } catch (error) {
    console.error(`Error loading translations for language: ${lang}`, error);
    res.status(500).json(errorTranslations);
  }
};
