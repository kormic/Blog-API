import IUserService from '../../../Application.Services/User/IUserService';
import { multerFactory, storageOptions } from '../../../Helpers/Multer/config';
import { RequestHandler } from 'express-serve-static-core';
import { Request, Response } from 'express';


export async function handleUploadProfileImageRequest(req: Request, res: Response, userService: IUserService): Promise<{ success?: boolean, msg?: string, errorMessage?: string, errorStackTrace?: any}> {
    const storagePath = storageOptions.destination
    storageOptions.destination = storageOptions.destination.concat('profile-images/').concat(req.user.id).concat('/');
    const createMulterInstance = multerFactory(storageOptions);

    try {
        const uploadPromise = await promisifyMulter(createMulterInstance().single('userFile'), req, res);
        const profileImageUrl = '/profile-images/' + req.user.id + '/profile.' + req.file.originalname.split('.')[1];

        const updated = await userService.setProfileImageUrl(req.user.id, profileImageUrl);
        storageOptions.destination = storagePath;

        return { success: updated, msg: "Profile Image added succesfully" };
    } catch(err) {
        storageOptions.destination = storagePath;
        return { errorMessage: err.message, errorStackTrace: err.stack };
    }
}

function promisifyMulter(multerInstance: RequestHandler, req: Request, res: Response) {
        return new Promise((resolve, reject) => {
            multerInstance(req, res, (err) => {
                if(err) {
                    console.log(err);
                    reject(err);
                } else {
                    resolve();
                }
            });
    });
}