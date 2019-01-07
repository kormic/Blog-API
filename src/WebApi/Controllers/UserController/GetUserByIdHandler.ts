import User from "../../../Domain/Models/User/User";
import IUserService from "../../../Application.Services/User/IUserService";
import UserService from "../../../Application.Services/User/UserService";

export function handleGetUserById(req, res, next) {
    try {
        let userService: IUserService = <UserService>req.userService;
        
        userService.getById(req.params.id)
            .then((user: User) => {
                res.json(User.toProfileResponse(user));
            })
            .catch(err => {
                res.json({ errorMessage: err.message, errorStackTrace: err.stack });
            });
    }
    catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}