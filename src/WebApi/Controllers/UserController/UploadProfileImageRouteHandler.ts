import * as multer from 'multer';
import IUserService from '../../../Application.Services/User/IUserService';
import UserService from '../../../Application.Services/User/UserService';
import { storageOptions } from '../../../Helpers/Multer/config';
import { RequestHandler } from 'express-serve-static-core';
import { Request, Response } from 'express';

export async function handleUploadProfileImageRequest(req: Request, res: Response) {
    const storagePath = storageOptions.destination
    storageOptions.destination = storageOptions.destination.concat('profile-images/').concat(req.user.id).concat('/');
    const upload = multer({storage: multer.diskStorage(storageOptions)}).single('userFile');

    try {
        const uploadPromise = await promisifyMulter(upload, req, res);

        let userService: IUserService = <UserService>req['userService'];
        let profileImageUrl = '/profile-images/' + req.user.id + '/profile.' + req.file.originalname.split('.')[1];
    
        const updated = await userService.setProfileImageUrl(req.user.id, profileImageUrl);
        storageOptions.destination = storagePath;
        res.json({ success: updated, msg: "Profile Image added succesfully" });
    } catch(err) {
        storageOptions.destination = storagePath;
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}

function promisifyMulter(upload: RequestHandler, req: Request, res: Response) {
        return new Promise((resolve, reject) => {
            upload(req, res, (err) => {
                if(err) {
                    reject(err);
                } else {
                    resolve();
                }
            });
    });
}