import ProfileUserResponseDTO from "../../Domain/Dtos/Users/ProfileUserResponseDTO";

export function handleProfileRequest(req, res, next) {
    res.json({ "user": <ProfileUserResponseDTO>req.user });
}