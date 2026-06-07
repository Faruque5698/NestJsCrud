import { diskStorage } from 'multer';
import { extname } from 'path';

export const fileUpload = (folder: string) => ({
  storage: diskStorage({
    destination: `./uploads/${folder}`,

    filename: (req, file, callback) => {
      const uniqueName =
        Date.now() +
        '-' +
        Math.round(Math.random() * 1e9) +
        extname(file.originalname);

      callback(null, uniqueName);
    },
  }),
});