import IUserService from '../../../Application.Services/User/IUserService';
import { Request, Response } from 'express';


export async function handleUploadProfileImageRequest(req: Request, res: Response, userService: IUserService, multerFactory:any, storageOptions:any, promisifyMulter: any): Promise<{ success?: boolean, msg?: string, errorMessage?: string, errorStackTrace?: any}> {
    const storagePath = storageOptions.destination
    storageOptions.destination = storageOptions.destination.concat('profile-images/').concat(req.user.id).concat('/');
    const createMulterInstance = multerFactory(storageOptions);

    try {
        const uploadPromise = await promisifyMulter(createMulterInstance().single('userFile'), req, res);
        const profileImageUrl = '/profile-images/' + req.user.id + '/profile.' + req['file'].originalname.split('.')[1];

        const updated = await userService.setProfileImageUrl(req.user.id, profileImageUrl);
        storageOptions.destination = storagePath;

        return { success: updated, msg: "Profile Image added succesfully" };
    } catch(err) {
        storageOptions.destination = storagePath;
        return { errorMessage: err.message, errorStackTrace: err.stack };
    }
}