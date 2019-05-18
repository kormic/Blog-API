import { Request } from "express";
import * as multer from "multer";

export const storageOptions = {
    destination: 'uploads/profile-images/',
    filename: function (req: Request, file: { originalname: string }, callback: Function) {
        callback(null, 'profile.'+ file.originalname.split('.')[1]);
    }
};

export const multerFactory = (options: multer.DiskStorageOptions) => (): multer.Instance => multer({ storage: multer.diskStorage(options) });
