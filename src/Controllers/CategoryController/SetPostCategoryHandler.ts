import SetCategoryDTO from "../../models/dto/SetCategoryDTO";
import ICategoryService from "../../interfaces/ICategoryService";
import User from "../../models/domain/User";
import Role from "../../models/domain/Role";

export function handleSetPostCategory(req, res) {

    const setCategoryDTO = <SetCategoryDTO>req.body;

    try {
        let categoryService = <ICategoryService>req.categoryService
        categoryService.setPostCategory(setCategoryDTO.Post_id, setCategoryDTO.Category_id).then(result => {
            return res.json({ success: true, msg: 'Post Category Set'})
        })
    } catch (err) {
        return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
}