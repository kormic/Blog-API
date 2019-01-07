import ICategoryService from "./ICategoryService";
import AddCategoryDTO from "../../Domain/Dtos/Category/AddCategoryDTO";
import Category from "../../Domain/Models/Category/Category";
import ICategoryRepository from "../../DataAccess/Sql/Repositories/Category/ICategoryRepository";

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