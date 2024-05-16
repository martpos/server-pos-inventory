import { v2 as cloudinary } from "cloudinary";
import { config } from "dotenv";

config();

export const cloudinaryConfig = cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadImage = async (filePath: string) => {
  return await cloudinary.uploader.upload(filePath, {
    folder: "mart-pos",
    image_metadata: true,
    transformation: [
      { height: 700, width: 700, crop: "fill" },
      { quality: "auto:best" },
    ],
  });
};

export const deleteImage = async (id: string) => {
  return await cloudinary.uploader.destroy(id);
};
