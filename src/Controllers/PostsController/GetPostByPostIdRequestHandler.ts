import IPostService from "../../interfaces/IPostService";
import Post from "../../models/domain/Post";

export function handleGetPostByPostId(req, res, next) {

    try {
        let postService = <IPostService>req.postService;
        postService.getPostByPostId(req.params.postId).then((post: Post) => {
            res.json({posts: Post.toPostResponse(post)});
        })
    } catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}