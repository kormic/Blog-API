import { Response } from 'express';

import AddCategoryDTO from '../../../Domain/Dtos/Category/AddCategoryDTO';
import Role from '../../../Domain/Models/Role/Role';
import ICategoryService from '../../../Application.Services/Category/ICategoryService';
import { AuthenticatedRequest } from '../../../Domain/Models/User/AuthenticatedRequest';

export async function handleAddCategory(
  req: AuthenticatedRequest,
  res: Response,
  categoryService: ICategoryService
): Promise<{ success: boolean; msg: string }> {
  const newCategory = <AddCategoryDTO>req.body;
  const user = req.user;

  if (Role[user.role.toString()] === Role[Role.Human]) {
    throw { message: 'You are not authorized for this action' };
  }

  await categoryService.addCategory(newCategory);

  return { success: true, msg: 'Category added' };
}
