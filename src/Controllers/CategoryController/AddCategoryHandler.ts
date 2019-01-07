import ICategoryService from "../../interfaces/ICategoryService";

import AddCategoryDTO from "../../Domain/Dtos/Categories/AddCategoryDTO";
import User from "../../Domain/Models/User";
import Role from "../../Domain/Models/Role";

export function handleAddCategory(req, res) {

    const newCategory = <AddCategoryDTO>req.body;
    const user: User = req.user;

    if(user.role.toString() === Role[Role.Human])
        return res.status(403).json({ success: false, msg: 'You are not authorized for this action' });

    try {
        let categoryService = <ICategoryService>req.categoryService
        categoryService.addCategory(newCategory).then(result => {
            return res.json({ success: true, msg: "Category added" });
        })
    } catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}