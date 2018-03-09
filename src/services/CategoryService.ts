import ICategoryService from '../interfaces/ICategoryService';
import ICategoryRepository from '../interfaces/ICategoryRepository';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import Category from '../models/domain/Category';
import AddCategoryDTO from '../models/dto/AddCategoryDTO';

class CategoryService implements ICategoryService {

    private categoryRepository: ICategoryRepository;

    constructor(categoryRepository: ICategoryRepository) {
        this.categoryRepository = categoryRepository;
    }
}

export default CategoryService;