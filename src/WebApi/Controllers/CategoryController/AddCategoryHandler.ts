import AddCategoryDTO from "../../../Domain/Dtos/Category/AddCategoryDTO";
import User from "../../../Domain/Models/User/User";
import Role from "../../../Domain/Models/Role/Role";
import ICategoryService from "../../../Application.Services/Category/ICategoryService";
import { Request, Response } from "express";

export async function handleAddCategory(req: Request, res: Response, categoryService: ICategoryService): Promise<{ success: boolean, msg: string }> {
    const newCategory = <AddCategoryDTO>req.body;
    const user: User = req.user;

    if(Role[user.role.toString()] === Role[Role.Human]) {
        return { success: false, msg: 'You are not authorized for this action' };
    }
    
    const result = await categoryService.addCategory(newCategory)
    
    return { success: true, msg: "Category added" };
}