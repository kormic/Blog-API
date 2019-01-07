import SetCategoryDTO from "../../../Domain/Dtos/Category/SetCategoryDTO";
import IPostService from "../../../Application.Services/Post/IPostService";
import ICategoryService from "../../../Application.Services/Category/ICategoryService";

export function handleSetPostCategory(req, res) {
    
    const setCategoryDTO = <SetCategoryDTO>req.body;

    try {
        let postService = <IPostService>req.postService;
        let categoryService = <ICategoryService>req.categoryService
        
        postService.getPostByPostId(setCategoryDTO.Post_id).then(post => {
            
            if(post.user_id != req.user.id)
                return res.status(500).json({ success: false, msg: 'You are not allowed to set this post\'s category' });

            categoryService.setPostCategory(setCategoryDTO.Post_id, setCategoryDTO.Category_id).then(result => {
                return res.json({ success: true, msg: 'Post Category Set'})
            }).catch((err) => {
                return res.status(500).json({ success: false, msg: 'Post Category Set Failed' });
            });
        
        });
    } catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}