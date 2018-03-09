import AddCategoryDTO from "../../models/dto/AddCategoryDTO";
import ICategoryService from "../../interfaces/ICategoryService";

export function handleAddCategory(req, res) {

    const newCategory = <AddCategoryDTO>req.body;

    try {
        let categoryService = <ICategoryService>req.categoryService
        categoryService.addCategory(newCategory).then(result => {
            return res.json({ success: true, msg: "Category added" });
        })
    } catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}