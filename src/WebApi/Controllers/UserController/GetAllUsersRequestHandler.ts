import User from "../../../Domain/Models/User/User";
import IUserService from "../../../Application.Services/User/IUserService";
import ProfileUserResponseDTO from "../../../Domain/Dtos/User/ProfileUserResponseDTO";

export async function handleGetAllUsersRequest(req, res, userService: IUserService): Promise<ProfileUserResponseDTO[]> {
    const users = await userService.getAll();
        
    return User.toProfileResponseArray(users);          
}