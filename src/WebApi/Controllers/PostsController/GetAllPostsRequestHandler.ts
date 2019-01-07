import Post from "../../../Domain/Models/Post/Post";
import IPostService from "../../../Application.Services/Post/IPostService";

export function handleGetAllPosts(req, res, next) {

    try {
        let postService = <IPostService>req.postService;
        postService.getAllPosts().then((posts: Post[]) => {
            res.json({posts: Post.toPostArrayResponse(posts)});
        });
    } catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}