import { Response } from 'express';
import { Container, injectable } from 'inversify';

import TYPES from '../../Helpers/DI/Types';
import { CategoryRoute } from '../../WebApi/Routes/v1/CategoryRoutes';
import * as ErrorHandler from '../../WebApi/Routes/v1/utils';
import ICategoryService from '../../Application.Services/Category/ICategoryService';
import IPostService from '../../Application.Services/Post/IPostService';
import { PostServiceMOCK } from '../Mocks/PostServiceMock';
import Category from '../../Domain/Models/Category/Category';
import * as AddCategoryHandler from '../../WebApi/Controllers/CategoryController/AddCategoryHandler';
import * as GetPostCategoriesHandler from '../../WebApi/Controllers/CategoryController/GetPostCategoriesHandler';
import * as SetPostCategoryHandler from '../../WebApi/Controllers/CategoryController/SetPostCategoryHandler';
import { AuthenticatedRequest } from '../../Domain/Models/User/AuthenticatedRequest';

@injectable()
class CategoryServiceMOCK implements ICategoryService {
  addCategory(): Promise<unknown> {
    throw new Error('Method not implemented.');
  }
  setPostCategory(): Promise<unknown> {
    throw new Error('Method not implemented.');
  }
  getPostCategories(): Promise<Category[]> {
    throw new Error('Method not implemented.');
  }
}

describe('Category routes', () => {
  let categoryService: ICategoryService;
  let postService: IPostService;
  let categoryRoute: CategoryRoute;
  let container: Container;
  const request: Partial<AuthenticatedRequest> = {};
  let response: Partial<Response>;

  beforeEach(() => {
    response = {
      send: (body?) => body,
      status: () => ({} as Response),
      redirect: () => {
        // Empty body
      }
    };
    container = new Container();
    container
      .bind<ICategoryService>(TYPES.ICategoryService)
      .to(CategoryServiceMOCK);
    container.bind<IPostService>(TYPES.IPostService).to(PostServiceMOCK);
    categoryService = container.get(TYPES.ICategoryService);
    postService = container.get(TYPES.IPostService);
    categoryRoute = new CategoryRoute(categoryService, postService);
  });

  describe('success cases', () => {
    it('should return a response with success property true and msg "Category added", when adding a category succeeds', async () => {
      const stubHandler = vi
        .spyOn(AddCategoryHandler, 'handleAddCategory')
        .mockResolvedValue({ success: true, msg: 'Category Added' });
      const spySend = vi.spyOn(response, 'send');

      await categoryRoute.addCategory(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledWith(
        request,
        response,
        categoryService
      );
      expect(stubHandler).toHaveBeenCalledTimes(1);
      expect(spySend).toHaveBeenCalledWith({
        success: true,
        msg: 'Category Added'
      });
      expect(spySend).toHaveBeenCalledTimes(1);
    });
    it('should return a response with success property true and msg "Category set", when setting a category succeeds', async () => {
      const stubHandler = vi
        .spyOn(SetPostCategoryHandler, 'handleSetPostCategory')
        .mockResolvedValue({ success: true, msg: 'Category set' });
      const spySend = vi.spyOn(response, 'send');

      await categoryRoute.setCategoryToPost(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledWith(
        request as AuthenticatedRequest,
        response,
        categoryService,
        postService
      );
      expect(stubHandler).toHaveBeenCalledTimes(1);
      expect(spySend).toHaveBeenCalledWith({
        success: true,
        msg: 'Category set'
      });
      expect(spySend).toHaveBeenCalledTimes(1);
    });
    it('should return a response with success property true and a categories property with all categories', async () => {
      const testCategories = [
        new Category(1, '1', '1111'),
        new Category(2, '2', '2222'),
        new Category(3, '3', '3333')
      ];
      const stubHandler = vi
        .spyOn(GetPostCategoriesHandler, 'handleGetPostCategories')
        .mockResolvedValue({ success: true, categories: testCategories });
      const spySend = vi.spyOn(response, 'send');

      await categoryRoute.getPostCategories(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandler).toHaveBeenCalledWith(
        request as AuthenticatedRequest,
        response,
        categoryService
      );
      expect(stubHandler).toHaveBeenCalledTimes(1);
      expect(spySend).toHaveBeenCalledWith({
        success: true,
        categories: testCategories
      });
      expect(spySend).toHaveBeenCalledTimes(1);
    });
  });
  describe('error cases', () => {
    it('should handle the error "You are not authorized for this action", when a user with the role Human tries to add a category', async () => {
      vi.spyOn(
        SetPostCategoryHandler,
        'handleSetPostCategory'
      ).mockRejectedValue({
        message: 'You are not authorized for this action'
      });
      const stubHandleError = vi
        .spyOn(ErrorHandler, 'handleError')
        .mockImplementation(() => undefined);

      await categoryRoute.setCategoryToPost(
        request as AuthenticatedRequest,
        response as Response
      );

      expect(stubHandleError).toHaveBeenCalledWith(
        { message: 'You are not authorized for this action' },
        response
      );
      expect(stubHandleError).toHaveBeenCalledTimes(1);
    });
  });
});
