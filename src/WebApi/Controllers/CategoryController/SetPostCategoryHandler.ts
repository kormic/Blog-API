import SetCategoryDTO from "../../../Domain/Dtos/Category/SetCategoryDTO";
import IPostService from "../../../Application.Services/Post/IPostService";
import ICategoryService from "../../../Application.Services/Category/ICategoryService";
import { Request, Response } from "express";

export async function handleSetPostCategory(req: Request, res: Response) {
    const setCategoryDTO = <SetCategoryDTO>req.body;
    const postService = <IPostService>req['postService'];
    const categoryService = <ICategoryService>req['categoryService']
    
    const post = await postService.getPostByPostId(setCategoryDTO.Post_id);  
    
    if(post.user_id != req.user.id) {
        return res.status(500).json({ success: false, msg: 'You are not allowed to set this post\'s category' });
    }

    const result = await categoryService.setPostCategory(setCategoryDTO.Post_id, setCategoryDTO.Category_id);
    
    return res.json({ success: true, msg: 'Post Category Set'});
}