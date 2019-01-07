import Post from "../../../../Domain/Models/Post/Post";
import AddPostDTO from "../../../../Domain/Dtos/Post/AddPostDTO";

interface IPostRepository {
    getAllPosts(): Promise<Post[]>;
    getPostByPostId(postId: number): Promise<Post>;
    getPostsByUserId(userId: number): Promise<Post[]>;
    getPostsByCategoryId(category: number, offset?: number, limit?: number): Promise<Post[]>;
    addPost(post: AddPostDTO): Promise<any>;
    likePost(userId: number, postId: number, like:boolean): Promise<boolean>;
    getIfUserLikesPostByPostId(userId: number, postId:number): Promise<boolean>;
    getNumberOfPostLikes(postId: number): Promise<number>;
}

export default IPostRepository;