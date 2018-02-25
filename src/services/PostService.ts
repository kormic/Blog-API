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

    getPostByPostId(postId: number): Promise<Post> {
        return this.postRepository.getPostByPostId(postId);
    }

    getPostsByUserId(userId: number): Promise<Post[]> {
        return this.postRepository.getPostsByUserId(userId);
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
}

export default PostService;