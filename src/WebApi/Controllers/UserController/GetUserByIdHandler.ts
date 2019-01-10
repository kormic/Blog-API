import User from "../../../Domain/Models/User/User";
import IUserService from "../../../Application.Services/User/IUserService";
import UserService from "../../../Application.Services/User/UserService";

export async function handleGetUserById(req, res) {
    const userService: IUserService = <UserService>req.userService;
        
    const user = await userService.getById(req.params.id);

    return res.send(User.toProfileResponse(user));
}