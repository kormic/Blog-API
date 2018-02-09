import IUserService from "../../interfaces/IUserService";
import UserService from "../../services/UserService";
import User from "../../models/domain/User";

export function handleUploadProfileImageUrlRequest(req, res, next) {
    res.json({ success: true, msg: "Profile Image Url added succesfully" });
    // try {
    //     let userService: IUserService = <UserService>req.service;

    //     userService.getById(req.params.id)
    //         .then((user: User) => {
    //             res.json(User.toProfileResponse(user));
    //         })
    //         .catch(err => {
    //             res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    //         });
    // }
    // catch (err) {
    //     res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    // }
}