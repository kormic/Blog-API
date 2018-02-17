import * as multer from 'multer';
import { storageOptions } from '../../../config/multer/config';
import IUserService from '../../interfaces/IUserService';
import UserService from '../../services/UserService';

export function handleUploadProfileImageRequest(req, res) {
    let upload = multer({storage: multer.diskStorage(storageOptions)}).single('userFile');
    upload(req, res, (err) => {
        if (err)
            res.end(err);
        // res.end('File is uploaded')
        try {
            let userService: IUserService = <UserService>req.userService;
            let profileImageUrl = storageOptions.destination + req.user.id + '/' + req.file.originalname
            userService.setProfileImageUrl(req.user.id, profileImageUrl)
                .then((updated: boolean) => {
                    res.json({ success: updated, msg: "Profile Image added succesfully" });
                })
                .catch(err => {
                    res.json({ errorMessage: err.message, errorStackTrace: err.stack });
                });
        }
        catch (err) {
            res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    })
}