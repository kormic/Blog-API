import IPostService from "../../../Application.Services/Post/IPostService";

export function handleGetPostLikesRequest(req, res) {
    try {
        let postService = <IPostService>req.postService;
        postService.getNumberOfPostLikes(req.params.postId).then((likes: number) => {
            res.json({likes: likes});
        })
    } catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}