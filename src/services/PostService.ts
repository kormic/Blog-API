import IPostService from '../interfaces/IPostService';
import IPostRepository from '../interfaces/IPostRepository';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import PostRepository from '../repositories/PostRepository';
import Post from '../models/domain/Post';
import AddPostDTO from '../models/dto/AddPostDTO';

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