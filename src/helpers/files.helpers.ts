import fileUpload from 'express-fileupload';

export const getFileImage = (file_image: fileUpload.UploadedFile | fileUpload.UploadedFile[]) => {
  const isArray = file_image instanceof Array;
  const filePath = isArray ? file_image[0].tempFilePath : file_image.tempFilePath;
  return filePath;
};

export const getFileImages = (file_image: fileUpload.UploadedFile | fileUpload.UploadedFile[]) => {
  const isArray = file_image instanceof Array;
  const filePath = isArray ? file_image.map((i) => i.tempFilePath) : [file_image.tempFilePath];
  return filePath;
};
