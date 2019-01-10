import IPostService from "../../../Application.Services/Post/IPostService";
import Post from "../../../Domain/Models/Post/Post";
import { Request, Response } from 'express';

export async function handleGetPostByPostId(req: Request, res: Response) {
        const postService = <IPostService>req['postService'];
        
        const post = await postService.getPostByPostId(req.params.postId);

        res.json({post: Post.toPostResponse(post)});
}