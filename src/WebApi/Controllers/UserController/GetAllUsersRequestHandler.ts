import User from "../../../Domain/Models/User/User";
import IUserService from "../../../Application.Services/User/IUserService";

export async function handleGetAllUsersRequest(req, res, userService: IUserService) {
    const users = await userService.getAll();
        
    return res.send(User.toProfileResponseArray(users));          
}