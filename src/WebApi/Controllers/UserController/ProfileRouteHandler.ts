import ProfileUserResponseDTO from "../../../Domain/Dtos/User/ProfileUserResponseDTO";
import { Request, Response } from "express";

export function handleProfileRequest(req: Request, res: Response) {
    return res.send({ "user": <ProfileUserResponseDTO>req.user });
}