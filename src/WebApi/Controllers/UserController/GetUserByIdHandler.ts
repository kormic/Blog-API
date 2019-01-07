import IUserService from "../../../interfaces/IUserService";
import UserService from "../../../services/UserService";
import User from "../../../Domain/Models/User/User";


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