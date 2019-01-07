import IUserService from "../../../interfaces/IUserService";
import UserService from "../../../services/UserService";
import User from "../../../Domain/Models/User/User";


export function handleGetAllUsersRequest(req, res, next) {
    try {
        let userService: IUserService = <UserService>req.userService;

        userService.getAll()
            .then((users: User[]) => {
                return res.json(User.toProfileResponseArray(users));
            })
            .catch(err => {
                return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
            });
    }
    catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}