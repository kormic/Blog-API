import ProfileUserResponseDTO from "../../models/dto/ProfileUserResponseDTO";

export function handleProfileRequest(req, res, next) {
    res.json({ "user": <ProfileUserResponseDTO>req.user });
}