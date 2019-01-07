import IPostService from "../../../Application.Services/Post/IPostService";
import Post from "../../../Domain/Models/Post/Post";

export function handleGetPostByPostId(req, res, next) {
    try {
        let postService = <IPostService>req.postService;
        postService.getPostByPostId(req.params.postId).then((post: Post) => {
            res.json({post: Post.toPostResponse(post)});
        })
    } catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}