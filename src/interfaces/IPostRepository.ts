import Post from '../models/domain/Post';
import AddPostDTO from '../models/dto/AddPostDTO';

interface IPostRepository {
    getPostsByUserId(userId: number): Promise<Post[]>;
    addPost(post: AddPostDTO): Promise<any>;
}

export default IPostRepository;