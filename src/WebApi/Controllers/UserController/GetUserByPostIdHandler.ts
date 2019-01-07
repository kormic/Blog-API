import User from "../../../Domain/Models/User/User";
import IUserService from "../../../Application.Services/User/IUserService";
import UserService from "../../../Application.Services/User/UserService";

export function handelGetUserByPostId(req, res, next) {
    try {
        let userService: IUserService = <UserService>req.userService;
        
        userService.getUserByPostId(req.params.postId)
            .then((user: User) => {
                res.json({ success: true, user: User.toProfileResponse(user) });
            })
            .catch(err => {
                res.json({ errorMessage: err.message, errorStackTrace: err.stack });
            });
    }
    catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}