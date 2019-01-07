import IPostService from "./IPostService";
import Post from "../../Domain/Models/Post/Post";
import AddPostDTO from "../../Domain/Dtos/Post/AddPostDTO";
import IPostRepository from "../../DataAccess/Sql/Repositories/Post/IPostRepository";

class PostService implements IPostService {

    private postRepository: IPostRepository;

    constructor(postRepository: IPostRepository) {
        this.postRepository = postRepository;
    }

    getAllPosts(): Promise<Post[]> {
        return this.postRepository.getAllPosts();
    }

    getPostByPostId(postId: number): Promise<Post> {
        return this.postRepository.getPostByPostId(postId);
    }

    getPostsByUserId(userId: number): Promise<Post[]> {
        return this.postRepository.getPostsByUserId(userId);
    }

    getPostsByCategoryId(categoryId: number,  offset?: number, limit?: number): Promise<Post[]> {
        return this.postRepository.getPostsByCategoryId(categoryId,  offset, limit);
    }

    addPost(newPost: AddPostDTO): Promise<any> {
        return this.postRepository.addPost(newPost);
    }

    likePost(userId: number, postId: number, like: boolean): Promise<boolean> {
        return this.postRepository.likePost(userId, postId, like);
    }

    getIfUserLikesPostByPostId(userId: number, postId:number): Promise<boolean> {
        return this.postRepository.getIfUserLikesPostByPostId(userId, postId);
    }

    getNumberOfPostLikes(postId: number): Promise<number> {
        return this.postRepository.getNumberOfPostLikes(postId);
    }
}

export default PostService;