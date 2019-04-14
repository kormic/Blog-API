import UserService from "../../../Application.Services/User/UserService";
import IUserService from "../../../Application.Services/User/IUserService";
import { Response, Request } from "express";


export async function handleUploadProfileImageUrlRequest(req: Request, res: Response, userService: IUserService) {    
    const updated = await userService.setProfileImageUrl(req.user.id, req.body.profileImageUrl);
    
    return res.send({ success: updated, msg: "Profile Image Url added succesfully" });
    
}