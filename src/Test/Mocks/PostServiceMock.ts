import { injectable } from "inversify";
import * as sinon from 'sinon';

import IPostService from "../../Application.Services/Post/IPostService";

import Post from "../../Domain/Models/Post/Post";
import AddPostDTO from "../../Domain/Dtos/Post/AddPostDTO";
import EditPostDTO from "../../Domain/Dtos/Post/EditPostDTO";

@injectable()
export class PostServiceMOCK implements IPostService {
    getAllPosts(): Promise<Post[]> {
        throw new Error("Method not implemented.");
    }    
    getPostByPostId(postId: number): Promise<Post> {
        return Promise.resolve({ 
            id: 1,
            title: 'test title',
            short_body: 'test short_body',
            body: 'test body',
            likes: 1,
            user_id: 15,
            created_at: '2019/06/01',
            image_url: 'path_to_image_url',
            profile_image_url: 'path_to_profile_image_url',
            category_id: 1
         });
    }
    getPostsByUserId(userId: number): Promise<Post[]> {
        throw new Error("Method not implemented.");
    }
    getPostsByCategoryId(categoryId: number, offset?: number, limit?: number): Promise<Post[]> {
        throw new Error("Method not implemented.");
    }
    addPost(newPost: AddPostDTO): Promise<any> {
        throw new Error("Method not implemented.");
    }
    likePost(userId: number, postId: number, like: boolean): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    getIfUserLikesPostByPostId(userId: number, postId: number): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    getNumberOfPostLikes(postId: number): Promise<number> {
        throw new Error("Method not implemented.");
    }
    deletePostById(userId: number, postId: number): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    editPost(postId: number, editPostDTO: EditPostDTO): Promise<{ id: number }> {
        return Promise.resolve({ id: 1 });
    }
}