import { Response } from 'express';

import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';
import IPostService from '../../../Application.Services/Post/IPostService';

export async function handleGetPostLikeStatusRequest(
  req: AuthenticatedRequest,
  res: Response,
  postService: IPostService
): Promise<{ like: boolean }> {
  const result = await postService.getIfUserLikesPostByPostId(
    req.user.id,
    +req.params.postId
  );

  return { like: result };
}
