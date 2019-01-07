import AddPostDTO from "../../../Domain/Dtos/Post/AddPostDTO";
import IPostService from "../../../Application.Services/Post/IPostService";


export function handleAddPost(req, res) {
    const newPost = <AddPostDTO>req.body;

    if(!newPost.user_id) {
        return res.json({ success: false, msg: "Required fields are missing"});
    }
    
    try {
        let postService = <IPostService>req.postService
        
        postService.addPost(newPost).then(result => {
            return res.json({ success: true, postID: result.insertId, msg: "Post added" });
        }).catch(err => {
            return res.json({ errorMessage: "Failed to insert post.", errorStackTrace: err.code })
        }); 
    } catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}