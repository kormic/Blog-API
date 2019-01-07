import * as multer from 'multer';
import { storageOptions } from '../../../../config/multer/config';
import IUserService from '../../../Application.Services/User/IUserService';
import UserService from '../../../Application.Services/User/UserService';


export function handleUploadProfileImageRequest(req, res) {
    let storagePath = storageOptions.destination
    storageOptions.destination = storageOptions.destination.concat('profile-images/').concat(req.user.id).concat('/');
    let upload = multer({storage: multer.diskStorage(storageOptions)}).single('userFile');
    upload(req, res, (err) => {
        if (err)
            res.end(err);
        try {
            let userService: IUserService = <UserService>req.userService;
            let profileImageUrl = '/profile-images/' + req.user.id + '/profile.' + req.file.originalname.split('.')[1];
            userService.setProfileImageUrl(req.user.id, profileImageUrl)
                .then((updated: boolean) => {
                    storageOptions.destination = storagePath;
                    res.json({ success: updated, msg: "Profile Image added succesfully" });
                })
                .catch(err => {
                    storageOptions.destination = storagePath;
                    res.json({ errorMessage: err.message, errorStackTrace: err.stack });
                });
        }
        catch (err) {
            storageOptions.destination = storagePath;
            res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    })
}