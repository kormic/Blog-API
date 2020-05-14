import SetCategoryDTO from "../../models/dto/SetCategoryDTO";
import ICategoryService from "../../interfaces/ICategoryService";

export function handleGetPostCategories(req, res) {
    try {
        let categoryService = <ICategoryService>req.categoryService; 
        categoryService.getPostCategories().then(categoriesResult => {
            return res.json({ success: true, categories: categoriesResult})
        });
        
    } catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}