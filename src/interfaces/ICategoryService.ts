import Category from '../models/domain/Category';
import AddCategoryDTO from '../models/dto/AddCategoryDTO';

interface ICategoryService {
    addCategory(newCategory: AddCategoryDTO): Promise<any>;
    setPostCategory(postId: number, categoryId: number): Promise<any>
}

export default ICategoryService;