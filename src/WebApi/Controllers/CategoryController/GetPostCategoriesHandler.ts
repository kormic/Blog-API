import ICategoryService from "../../../Application.Services/Category/ICategoryService";
import { Request, Response } from "express";

export async function handleGetPostCategories(req: Request, res: Response, categoryService: ICategoryService) {    
    const categoriesResult = await categoryService.getPostCategories();
    
    return res.json({ success: true, categories: categoriesResult})
}