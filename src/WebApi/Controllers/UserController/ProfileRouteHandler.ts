import ProfileUserResponseDTO from "../../../Domain/Dtos/User/ProfileUserResponseDTO";

export function handleProfileRequest(req, res, next) {
    res.json({ "user": <ProfileUserResponseDTO>req.user });
}