import AddPostDTO from "../../../Domain/Dtos/Post/AddPostDTO";
import IPostService from "../../../Application.Services/Post/IPostService";
import { Request, Response } from 'express';

export async function handleAddPost(req: Request, res: Response, postService: IPostService): Promise<{ success: boolean, postID?: number, msg: string }> {
    const newPost = <AddPostDTO>req.body;

    if(!newPost.user_id) {
        return { success: false, msg: "Required fields are missing"};
    }
        
    const result = await postService.addPost(newPost);
    
    return { success: true, postID: result.insertId, msg: "Post added" };
}