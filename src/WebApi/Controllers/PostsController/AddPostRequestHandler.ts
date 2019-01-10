import AddPostDTO from "../../../Domain/Dtos/Post/AddPostDTO";
import IPostService from "../../../Application.Services/Post/IPostService";
import { Request, Response } from 'express';

export async function handleAddPost(req: Request, res: Response) {
    const newPost = <AddPostDTO>req.body;

    if(!newPost.user_id) {
        return res.send({ success: false, msg: "Required fields are missing"});
    }
    
    const postService = <IPostService>req['postService'];
    
    const result = await postService.addPost(newPost);
    
    return res.json({ success: true, postID: result.insertId, msg: "Post added" });
}