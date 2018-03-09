import Category from '../models/domain/Category';
import AddCategoryDTO from '../models/dto/AddCategoryDTO';

interface ICategoryService {
    addPost(newCategory: AddCategoryDTO): Promise<any>;
}

export default ICategoryService;