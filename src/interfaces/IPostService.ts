import Post from '../models/domain/post';

interface IPostService {
    getPostByUserId(userId: number): Promise<Post>;
}

export default IPostService;