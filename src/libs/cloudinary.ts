import { v2 as cloudinary } from 'cloudinary';
import { config } from 'dotenv';
import { getFileImage, getFileImages } from '../utilities';
import fileUpload from 'express-fileupload';
import fs from 'fs-extra';

config();

export const cloudinaryConfig = cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadImage = async (filePath: string) => {
  return await cloudinary.uploader.upload(filePath, {
    folder: 'mart-pos',
    image_metadata: true,
    transformation: [{ height: 700, width: 700, crop: 'fill' }, { quality: 'auto:best' }],
  });
};

export const deleteImage = async (id: string) => {
  return await cloudinary.uploader.destroy(id);
};

export const uploadImageCloud = async (
  file: fileUpload.UploadedFile | fileUpload.UploadedFile[],
) => {
  const filePath = getFileImage(file);
  const result = await uploadImage(filePath);
  await fs.remove(filePath);
  return result;
};

export const uploadImagesCloud = async (
  file: fileUpload.UploadedFile | fileUpload.UploadedFile[],
) => {
  const filePath = getFileImages(file);
  const results = await Promise.all(
    filePath.map(async (f) => {
      const result = await uploadImage(f);
      await fs.remove(f);
      return result;
    }),
  );
  return results;
};
