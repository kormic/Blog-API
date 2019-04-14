import * as passport from 'passport';

import { 
    handleAddPost, 
    handleGetPostsByUserId, 
    handleGetAllPosts, 
    handleGetPostByPostId, 
    handleSetLikeRequest, 
    handleGetPostLikeStatusRequest, 
    handleGetPostLikesRequest, 
    handleGetPostsByCategoryId 
} from '../Controllers/PostsController/index';

import { Request, Response } from 'express';
import { controller, httpPost, httpGet } from 'inversify-express-utils';
import { NextFunction } from 'express-serve-static-core';
import { inject } from 'inversify';
import TYPES from '../../Helpers/DI/Types';
import IPostService from '../../Application.Services/Post/IPostService';

@controller('/posts')
class PostRoutes {
    
    constructor(@inject(TYPES.IPostService) private postService: IPostService) { }

    @httpGet('/', passport.authenticate('jwt', { session: false }))
    async getAllPosts(req: Request, res: Response) {
        try {
            await handleGetAllPosts(req, res, this.postService);
        } catch (err) {
            res.send({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpGet('/like/:postId', passport.authenticate('jwt', { session: false }))
    async getPostLikeStatus(req: Request, res: Response) {
        try {
            await handleGetPostLikeStatusRequest(req, res, this.postService);
        } catch (err) {
            return res.send({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpGet('/likes/:postId')
    async getPostLikes(req: Request, res: Response) {
        try {
            await handleGetPostLikesRequest(req, res, this.postService);
        } catch (err) {
            res.send({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpGet('/user/:userId', passport.authenticate('jwt', { session: false }))
    async getPostsByUserId(req: Request, res: Response) {
        try {
            await handleGetPostsByUserId(req, res, this.postService);
        } catch (err) {
            res.send({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpGet('/category/:categoryId/')
    async getPostByCategoryId(req: Request, res: Response) {
        try {
            await handleGetPostsByCategoryId(req, res, this.postService);
        } catch (err) {
            res.send({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpGet('/:postId')
    async getPostById(req: Request, res: Response) {
        try {
            await handleGetPostByPostId(req, res, this.postService);
        } catch (err) {
            return res.send({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpPost('/like', passport.authenticate('jwt', { session: false }))
    async likePost(req: Request, res: Response) {
        try {
            await handleSetLikeRequest(req, res, this.postService);
        } catch (err) {
            return res.send({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpPost('/add', passport.authenticate('jwt', { session: false }))
    async addPost(req: Request, res: Response, next: NextFunction) {
        try {
            await handleAddPost(req, res, this.postService);
        } catch (err) {
            return res.send({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }
}