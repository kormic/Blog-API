import User from "../../../Domain/Models/User/User";
import IUserService from "../../../Application.Services/User/IUserService";
import UserService from "../../../Application.Services/User/UserService";


export async function handleGetAllUsersRequest(req, res) {
    let userService: IUserService = <UserService>req.userService;

    const users = await userService.getAll();
        
    return res.send(User.toProfileResponseArray(users));          
}