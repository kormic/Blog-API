import PostRepository from "../../../repositories/PostRepository";
import IUnitOfWork from "../../../../config/unitOfWork/IUnitOfWork";
import PostService from "../../../Application.Services/Post/PostService";


export class PostsController {
    static attachPostRepository(req, res, next) {
        req.postRepo = new PostRepository(<IUnitOfWork>req.uow);
    }
    static  attachPostService(req, res) {
        req.postService = new PostService(<PostRepository>req.postRepo);
    }
}