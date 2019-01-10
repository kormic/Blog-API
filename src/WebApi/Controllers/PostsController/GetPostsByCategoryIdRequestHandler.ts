import Post from "../../../Domain/Models/Post/Post";
import IPostService from "../../../Application.Services/Post/IPostService";
import { Request, Response } from "express";

export async function handleGetPostsByCategoryId(req: Request, res: Response) {
    const postService = <IPostService>req['postService'];

    const posts = await postService.getPostsByCategoryId(req.params.categoryId,+req.query.offset,+req.query.limit)
    
    return res.send({posts: Post.toPostArrayResponse(posts)});
}