import Post from "../../Domain/Models/Post/Post";
import AddPostDTO from "../../Domain/Dtos/Post/AddPostDTO";
import { QueryResponse } from "../../Domain/Dtos/QueryResponse";

interface IPostService {
    getAllPosts(): Promise<Post[]>;
    getPostByPostId(postId: number): Promise<Post>;
    getPostsByUserId(userId: number, offset?: number, limit?: number): Promise<Post[]>;
    getPostsByCategoryId(categoryId: number, offset?: number, limit?: number): Promise<Post[]>;
    addPost(newPost: AddPostDTO): Promise<QueryResponse>;
    likePost(userId: number, postId: number, like: boolean): Promise<boolean>;
    getIfUserLikesPostByPostId(userId: number, postId:number): Promise<boolean>;
    getNumberOfPostLikes(postId: number): Promise<number>;
    deletePostById(userId: number, postId: number): Promise<boolean>;
}

export default IPostService;