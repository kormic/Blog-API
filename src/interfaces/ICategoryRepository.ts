import Category from '../models/domain/Category';
import AddCategoryDTO from '../models/dto/AddCategoryDTO';

interface ICategoryRepository {
    addCategory(newCategory: AddCategoryDTO): Promise<any>;
    setPostCategory(postId: number, categoryId: number): Promise<any>;
    getPostCategories(): Promise<Category[]>;
}

export default ICategoryRepository;