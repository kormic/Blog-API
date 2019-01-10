import IPostService from "../../../Application.Services/Post/IPostService";
import { Request, Response } from 'express';

export async function handleGetPostLikesRequest(req: Request, res: Response) {
    const postService = <IPostService>req['postService'];
    const likes = await postService.getNumberOfPostLikes(req.params.postId);

    return res.send({likes: likes});
}