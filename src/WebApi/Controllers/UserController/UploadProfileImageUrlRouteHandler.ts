import UserService from "../../../Application.Services/User/UserService";
import IUserService from "../../../Application.Services/User/IUserService";


export function handleUploadProfileImageUrlRequest(req, res, next) {
    try {
        let userService: IUserService = <UserService>req.userService;
        userService.setProfileImageUrl(req.user.id, req.body.profileImageUrl)
            .then((updated: boolean) => {
                res.json({ success: updated, msg: "Profile Image Url added succesfully" });
            })
            .catch(err => {
                res.json({ errorMessage: err.message, errorStackTrace: err.stack });
            });
    }
    catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}