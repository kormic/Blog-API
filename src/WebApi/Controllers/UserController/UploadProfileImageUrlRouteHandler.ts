import UserService from "../../../Application.Services/User/UserService";
import IUserService from "../../../Application.Services/User/IUserService";


export async function handleUploadProfileImageUrlRequest(req, res) {
    const userService: IUserService = <UserService>req.userService;
    
    const updated = await userService.setProfileImageUrl(req.user.id, req.body.profileImageUrl);
    
    return res.send({ success: updated, msg: "Profile Image Url added succesfully" });
    
}