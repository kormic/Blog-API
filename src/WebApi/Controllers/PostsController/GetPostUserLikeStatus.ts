import IPostService from "../../../Application.Services/Post/IPostService";
import { Request, Response } from 'express';

export async function handleGetPostLikeStatusRequest(req: Request, res: Response, postService: IPostService) {
    const result = await postService.getIfUserLikesPostByPostId(req.user.id, req.params.postId);

    return res.json({ like: result });
}