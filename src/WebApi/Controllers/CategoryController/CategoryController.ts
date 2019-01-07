import CategoryRepository from "../../../repositories/CategoryRepository";
import IUnitOfWork from "../../../../config/unitOfWork/IUnitOfWork";
import CategoryService from "../../../Application.Services/Category/CategoryService";

export class CategoryController {
    static attachCategoryRepository(req, res, next) {
        req.categoryRepo = new CategoryRepository(<IUnitOfWork>req.uow);
    }
    static  attachCategoryService(req, res) {
        req.categoryService = new CategoryService(<CategoryRepository>req.categoryRepo);
    }
}