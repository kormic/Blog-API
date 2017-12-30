import Post from '../models/domain/post';

interface IPostRepository {
    getPostsByUserId(userId: number): Promise<Post[]>;
}

export default IPostRepository;