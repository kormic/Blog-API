import Category from '../models/domain/Category';
import AddCategoryDTO from '../models/dto/AddCategoryDTO';

interface ICategoryRepository {
    addCategory(newCategory: AddCategoryDTO): Promise<any>;
}

export default ICategoryRepository;