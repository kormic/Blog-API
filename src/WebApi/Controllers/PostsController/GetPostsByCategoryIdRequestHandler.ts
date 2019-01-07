import Post from "../../../Domain/Models/Post/Post";
import IPostService from "../../../Application.Services/Post/IPostService";

export function handleGetPostsByCategoryId(req, res, next) {

    try {
        let postService = <IPostService>req.postService;

        postService.getPostsByCategoryId(req.params.categoryId,+req.query.offset,+req.query.limit).then((posts: Post[]) => {
            res.json({posts: Post.toPostArrayResponse(posts)});
        })
    } catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}