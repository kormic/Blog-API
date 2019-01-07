import AddCategoryDTO from "../../../Domain/Dtos/Category/AddCategoryDTO";
import User from "../../../Domain/Models/User/User";
import Role from "../../../Domain/Models/Role/Role";
import ICategoryService from "../../../Application.Services/Category/ICategoryService";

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