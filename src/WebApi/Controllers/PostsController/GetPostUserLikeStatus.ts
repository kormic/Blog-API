import IPostService from "../../../Application.Services/Post/IPostService";

export function handleGetPostLikeStatusRequest(req, res) {
    try {
        let postService = <IPostService>req.postService

        postService.getIfUserLikesPostByPostId(req.user.id, req.params.postId).then(result => {
            return res.json({ like: result });
        })
    } catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}