import LikePostDTO from "../../../Domain/Dtos/Post/LikePostDTO";
import IPostService from "../../../Application.Services/Post/IPostService";
import { Request, Response } from 'express';

export async function handleSetLikeRequest(req: Request, res: Response) {
    const likePostDTO = <LikePostDTO>req.body;
    const postService = <IPostService>req['postService'];

    const result = await postService.likePost(req.user.id, likePostDTO.post_id, likePostDTO.like);

    return res.send({ success: true, msg: `Like set to ${likePostDTO.like} for post with post id ${likePostDTO.post_id}` });
}