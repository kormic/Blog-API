import ICategoryService from '../interfaces/ICategoryService';
import ICategoryRepository from '../interfaces/ICategoryRepository';
import Category from '../models/domain/Category';
import AddCategoryDTO from '../Domain/Dtos/Categories/AddCategoryDTO';

class CategoryService implements ICategoryService {

    private categoryRepository: ICategoryRepository;

    constructor(categoryRepository: ICategoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    addCategory(newCategory: AddCategoryDTO): Promise<any> {
        return this.categoryRepository.addCategory(newCategory);
    }

    setPostCategory(postId: number, categoryId: number): Promise<any> {
        return this.categoryRepository.setPostCategory(postId, categoryId);
    }

    getPostCategories(): Promise<Category[]> {
        return this.categoryRepository.getPostCategories();
    }

}

export default CategoryService;