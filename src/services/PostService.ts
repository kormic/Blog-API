import IPostService from '../interfaces/IPostService';
import IPostRepository from '../interfaces/IPostRepository';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import PostRepository from '../repositories/PostRepository';
import Post from '../models/domain/post';

class PostService implements IPostService {

    private postRepository: IPostRepository;
  
    constructor(uow: IUnitOfWork) {
        this.postRepository = new PostRepository(uow);
    }

    getPostsByUserId(userId: number): Promise<Post[]> {
        return this.postRepository.getPostsByUserId(userId);
    }

}

export default PostService;