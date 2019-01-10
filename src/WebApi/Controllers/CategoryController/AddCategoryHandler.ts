import AddCategoryDTO from "../../../Domain/Dtos/Category/AddCategoryDTO";
import User from "../../../Domain/Models/User/User";
import Role from "../../../Domain/Models/Role/Role";
import ICategoryService from "../../../Application.Services/Category/ICategoryService";
import { Request, Response } from "express";

export async function handleAddCategory(req: Request, res: Response) {
    const newCategory = <AddCategoryDTO>req.body;
    const user: User = req.user;

    if(user.role.toString() === Role[Role.Human]) {
        return res.status(403).json({ success: false, msg: 'You are not authorized for this action' });
    }
    
    const categoryService = <ICategoryService>req['categoryService'];

    const result = await categoryService.addCategory(newCategory)
    
    return res.json({ success: true, msg: "Category added" });
}