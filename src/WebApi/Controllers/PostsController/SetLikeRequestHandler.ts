import LikePostDTO from "../../../Domain/Dtos/Post/LikePostDTO";
import IPostService from "../../../Application.Services/Post/IPostService";

export function handleSetLikeRequest(req, res) {
    let likePostDTO = <LikePostDTO>req.body;

    try {
        let postService = <IPostService>req.postService
        postService.likePost(req.user.id, likePostDTO.post_id, likePostDTO.like).then(result => {
            return res.json({ success: true, msg: `Like set to ${likePostDTO.like} for post with post id ${likePostDTO.post_id}` });
        })
    } catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}