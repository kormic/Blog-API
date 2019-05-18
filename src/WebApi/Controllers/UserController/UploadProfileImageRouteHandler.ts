import IUserService from '../../../Application.Services/User/IUserService';
import { Request, Response } from 'express';
import * as multer from 'multer';


export async function handleUploadProfileImageRequest(
        req: Request,
        res: Response,
        userService: IUserService,
        multerFactory:any,
        storageOptions: multer.DiskStorageOptions,
        promisifyMulter: any
    ): Promise<{ success?: boolean, msg?: string, errorMessage?: string, errorStackTrace?: any}> {
        const storageOptionsClone = Object.assign({}, storageOptions);
        storageOptionsClone.destination = (storageOptions.destination! as String).concat(req.user.id).concat('/');
        const createMulterInstance = multerFactory(storageOptionsClone);

        try {
            const uploadPromise = await promisifyMulter(createMulterInstance().single('userFile'), req, res);
            const profileImageUrl = '/profile-images/' + req.user.id + '/profile.' + req.file.originalname.split('.')[1];

            const updated = await userService.setProfileImageUrl(req.user.id, profileImageUrl);

            return { success: updated, msg: "Profile Image added succesfully" };
        } catch(err) {
            console.log(err);
            return { errorMessage: err.message, errorStackTrace: err.stack };
        }
}