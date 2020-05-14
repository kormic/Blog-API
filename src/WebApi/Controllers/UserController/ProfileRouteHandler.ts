import ProfileUserResponseDTO from "../../../Domain/Dtos/User/ProfileUserResponseDTO";
import { Request, Response } from "express";

export function handleProfileRequest(req: Request, res: Response): { user: ProfileUserResponseDTO } {
    return { user: <ProfileUserResponseDTO>req.user };
}