import { Options } from 'express-fileupload';

export const fileuploadConfig: Options = {
  useTempFiles: true,
  tempFileDir: './photos',
};
