import { Response } from 'express';

import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';
import ProfileUserResponseDTO from '../../../Domain/Dtos/User/ProfileUserResponseDTO';

export function handleProfileRequest(
  req: AuthenticatedRequest,
  res: Response
): { user: ProfileUserResponseDTO } {
  return {
    user: {
      ...req.user,
      registration_date: req.user.registration_date.toString()
    }
  };
}
