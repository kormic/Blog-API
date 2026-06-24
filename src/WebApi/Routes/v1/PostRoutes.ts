import { Response } from 'express';
import {
  ApplyMiddleware,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Request as HttpRequest,
  Response as HttpResponse
} from '@inversifyjs/http-core';
import { inject } from 'inversify';

import {
  handleAddPost,
  handleGetPostsByUserId,
  handleGetPostByPostId,
  handleSetLikeRequest,
  handleGetPostLikeStatusRequest,
  handleGetPostLikesRequest,
  handleGetPostsByCategoryId,
  handleDeletePostRequest,
  handleEditPost,
  handleSetPostAsUserFavourite
} from '@controllers/PostsController';
import { handleGetTags } from '@controllers/TagsController';
import TYPES from '@helpers/DI/Types';
import IPostService from '@services/Post/IPostService';
import ITagService from '@services/Tag/ITagService';
import { ROUTES } from '@constants';
import IAuthorizationService from '@services/Authorization/IAuthorizationService';
import { AuthenticatedRequest } from '@models/User/AuthenticatedRequest';
import { handleError } from './utils';
import { JwtAuthMiddleware } from '../../Middleware/JwtAuthMiddleware';

@Controller(`${ROUTES.API_ROOT}/${ROUTES.API_VERSION.V1}/posts`)
export class PostRoute {
  constructor(
    @inject(TYPES.IPostService) private postService: IPostService,
    @inject(TYPES.IAuthorizationService)
    private authorizationService: IAuthorizationService,
    @inject(TYPES.ITagService) private tagService: ITagService
  ) {}

  // @httpGet('/')
  // async getAllPosts(req: AuthenticatedRequest, res: Response) {
  //     try {
  //         const response = await handleGetAllPosts(req, res, this.postService);

  //         res.send(response);
  //     } catch (err) {
  //         return handleError(err, res)
  //     }
  // }

  @Get('')
  async getPostByCategoryId(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleGetPostsByCategoryId(
        req,
        res,
        this.postService
      );

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Get('/tags')
  async getTags(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleGetTags(req, res, this.tagService);

      res.send({ tags: response });
    } catch {
      res.send({ errorMessage: 'Something went wrong when retrieving tags' });
    }
  }

  @Get('/like/:postId')
  async getPostLikeStatus(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleGetPostLikeStatusRequest(
        req,
        res,
        this.postService
      );

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Get('/likes/:postId')
  async getPostLikes(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleGetPostLikesRequest(
        req,
        res,
        this.postService
      );

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Get('/user/:userId')
  @ApplyMiddleware(JwtAuthMiddleware)
  async getPostsByUserId(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleGetPostsByUserId(req, res, this.postService);

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Get('/:postId')
  async getPostById(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleGetPostByPostId(req, res, this.postService);

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Post('/like')
  @ApplyMiddleware(JwtAuthMiddleware)
  async likePost(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleSetLikeRequest(req, res, this.postService);

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Post('/user/favourites')
  @ApplyMiddleware(JwtAuthMiddleware)
  async setPostAsUserFavourite(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleSetPostAsUserFavourite(
        +req.body.postId,
        +req.user.id,
        this.postService
      );

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Put('/:postId')
  @ApplyMiddleware(JwtAuthMiddleware)
  async editPostWithId(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const postId = await handleEditPost(req, res, this.postService);

      res.send({ postId });
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Post('/add')
  @ApplyMiddleware(JwtAuthMiddleware)
  async addPost(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleAddPost(
        req,
        this.postService,
        this.authorizationService
      );

      res.status(201).send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Delete('/:postId')
  @ApplyMiddleware(JwtAuthMiddleware)
  async deletePostById(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleDeletePostRequest(
        req,
        res,
        this.postService
      );

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }
}
