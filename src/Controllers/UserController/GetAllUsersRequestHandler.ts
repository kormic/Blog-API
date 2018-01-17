import IUserService from "../../interfaces/IUserService";
import UserService from "../../services/UserService";
import User from "../../models/domain/User";

export function handleGetAllUsersRequest(req, res, next) {
    try {
        let userService: IUserService = <UserService>req.userService;

        userService.getAll()
            .then((users: User[]) => {
                res.json(User.toProfileResponseArray(users));
            })
            .catch(err => {
                res.json({ errorMessage: err.message, errorStackTrace: err.stack });
            });
    }
    catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}