import Category from '../models/domain/Category';
import AddCategoryDTO from '../models/dto/AddCategoryDTO';

interface ICategoryService {
    addCategory(newCategory: AddCategoryDTO): Promise<any>;
}

export default ICategoryService;