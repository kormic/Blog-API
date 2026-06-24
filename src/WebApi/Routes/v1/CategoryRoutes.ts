import { Response } from 'express';
import {
  ApplyMiddleware,
  Controller,
  Get,
  Post,
  Request as HttpRequest,
  Response as HttpResponse
} from '@inversifyjs/http-core';
import { inject } from 'inversify';

import {
  handleAddCategory,
  handleSetPostCategory,
  handleGetPostCategories
} from '@controllers/CategoryController/index';
import ICategoryService from '@services/Category/ICategoryService';
import IPostService from '@services/Post/IPostService';
import { AuthenticatedRequest } from '@models/User/AuthenticatedRequest';
import TYPES from '@helpers/DI/Types';
import { ROUTES } from '@constants';
import { handleError } from './utils';
import { JwtAuthMiddleware } from '../../Middleware/JwtAuthMiddleware';

@Controller(`${ROUTES.API_ROOT}/${ROUTES.API_VERSION.V1}/categories`)
export class CategoryRoute {
  constructor(
    @inject(TYPES.ICategoryService) private categoryService: ICategoryService,
    @inject(TYPES.IPostService) private postService: IPostService
  ) {}

  @Get('/')
  async getPostCategories(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleGetPostCategories(
        req,
        res,
        this.categoryService
      );

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Post('/add')
  @ApplyMiddleware(JwtAuthMiddleware)
  async addCategory(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleAddCategory(req, res, this.categoryService);

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Post('/setToPost')
  @ApplyMiddleware(JwtAuthMiddleware)
  async setCategoryToPost(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleSetPostCategory(
        req,
        res,
        this.categoryService,
        this.postService
      );

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }
}
