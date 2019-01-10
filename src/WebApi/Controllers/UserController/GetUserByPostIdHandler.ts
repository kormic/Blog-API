import User from "../../../Domain/Models/User/User";
import IUserService from "../../../Application.Services/User/IUserService";
import UserService from "../../../Application.Services/User/UserService";

export async function handelGetUserByPostId(req, res) {
    const userService: IUserService = <UserService>req.userService;
        
    const user = await userService.getUserByPostId(req.params.postId);
                
    return res.send({ success: true, user: User.toProfileResponse(user) });
}