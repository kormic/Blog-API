import IPostService from '../interfaces/IPostService';
import IPostRepository from '../interfaces/IPostRepository';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import PostRepository from '../repositories/PostRepository';
import Post from '../models/domain/post';
import AddPostDTO from '../models/dto/AddPostDTO';

class PostService implements IPostService {

    private postRepository: IPostRepository;
  
    // constructor(uow: IUnitOfWork) {
    //     this.postRepository = new PostRepository(uow);
    // }

    constructor(postRepository: IPostRepository) {
        this.postRepository = postRepository;
    }

    getPostsByUserId(userId: number): Promise<Post[]> {
        return this.postRepository.getPostsByUserId(userId);
    }

    addPost(newPost: AddPostDTO): Promise<any> {
        return this.postRepository.addPost(newPost);
    }

}

export default PostService;