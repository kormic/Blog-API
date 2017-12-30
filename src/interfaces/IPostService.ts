import Post from '../models/domain/post';

interface IPostService {
    getPostsByUserId(userId: number): Promise<Post[]>;
}

export default IPostService;