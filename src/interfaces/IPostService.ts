import Post from '../models/domain/Post';
import AddPostDTO from '../models/dto/AddPostDTO';

interface IPostService {
    getPostByPostId(postId: number): Promise<Post>;
    getPostsByUserId(userId: number): Promise<Post[]>;
    getPostsByCategoryId(categoryId: number, offset?: number, limit?: number): Promise<Post[]>;
    addPost(newPost: AddPostDTO): Promise<any>;
    likePost(userId: number, postId: number, like: boolean): Promise<boolean>;
    getIfUserLikesPostByPostId(userId: number, postId:number): Promise<boolean>;
    getNumberOfPostLikes(postId: number): Promise<number>;
}

export default IPostService;