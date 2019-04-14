import User from "../../../Domain/Models/User/User";
import IUserService from "../../../Application.Services/User/IUserService";
import UserService from "../../../Application.Services/User/UserService";
import { Response, Request } from "express";

export async function handleGetUserById(req: Request, res: Response, userService: IUserService) {        
    const user = await userService.getById(req.params.id);

    return res.send(User.toProfileResponse(user));
}