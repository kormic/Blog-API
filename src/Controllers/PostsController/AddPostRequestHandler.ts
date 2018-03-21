import AddPostDTO from "../../models/dto/AddPostDTO";
import IPostService from "../../interfaces/IPostService";

export function handleAddPost(req, res) {
    const newPost = <AddPostDTO>req.body;

    if(!newPost.user_id) {
        return res.json({ success: false, msg: "Required fields are missing"});
    }

    try {
        let postService = <IPostService>req.postService
        
        postService.addPost(newPost).then(result => {
            if(!result) { 
                throw new Error('Error'); 
            } 
            return res.json({ success: true, postID: result.insertId, msg: "Post added" });
        }).catch(err => res.json({ errorMessage: err.message, errorStackTrace: err.stack }));
    } catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}