import Post from '../models/domain/post';
import AddPostDTO from '../models/dto/AddPostDTO';

interface IPostService {
    getPostsByUserId(userId: number): Promise<Post[]>;
    addPost(newPost: AddPostDTO): Promise<any>;
}

export default IPostService;