import ICategoryService from "../../../Application.Services/Category/ICategoryService";
import { Request, Response } from "express";

export async function handleGetPostCategories(req: Request, res: Response) {
    const categoryService = <ICategoryService>req['categoryService']; 
    
    const categoriesResult = await categoryService.getPostCategories();
    
    return res.json({ success: true, categories: categoriesResult})
}