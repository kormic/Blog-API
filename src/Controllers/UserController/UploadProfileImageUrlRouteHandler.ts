import IUserService from "../../interfaces/IUserService";
import UserService from "../../services/UserService";
import User from "../../models/domain/User";

export function handleUploadProfileImageUrlRequest(req, res, next) {
    try {
        let userService: IUserService = <UserService>req.userService;
        userService.setProfileImageUrl(req.user.id, req.body.profileImageUrl)
            .then((updated: boolean) => {
                res.json({ success: updated, msg: "Profile Image Url added succesfully" });
            })
            // .catch(err => {
            //     res.json({ errorMessage: err.message, errorStackTrace: err.stack });
            // });
    }
    catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}