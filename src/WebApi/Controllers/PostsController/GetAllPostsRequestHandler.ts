import Post from "../../../Domain/Models/Post/Post";
import IPostService from "../../../Application.Services/Post/IPostService";
import { Request, Response } from 'express';

export async function handleGetAllPosts(req: Request, res: Response) {
    const postService = <IPostService>req['postService'];

    const posts = await postService.getAllPosts();
    
    res.json({ posts: Post.toPostArrayResponse(posts) });
}