import User from "../../../Domain/Models/User/User";
import IUserService from "../../../Application.Services/User/IUserService";
import { Request, Response } from "express";

export async function handelGetUserByPostId(req: Request, res: Response, userService: IUserService) {        
    const user = await userService.getUserByPostId(req.params.postId);
                
    return res.send({ success: true, user: User.toProfileResponse(user) });
}