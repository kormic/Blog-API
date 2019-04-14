import * as passport from 'passport';

import { 
    handleRegisterRequest, 
    handleAuthenticateRequest, 
    handleProfileRequest, 
    handleGetAllUsersRequest, 
    handleGetUserById, 
    handleUploadProfileImageUrlRequest,
    handleUploadProfileImageRequest,
    handelGetUserByPostId,
    handleConfirmEmailRequest
} from '../Controllers/UserController/index';

import { Request, Response } from 'express';
import { controller, httpPost, httpGet } from 'inversify-express-utils';
import { NextFunction } from 'express-serve-static-core';
import { inject } from 'inversify';
import TYPES from '../../Helpers/DI/Types';
import IUserService from '../../Application.Services/User/IUserService';
import NodeMailerWrapper from '../../Helpers/NodeMailer/NodeMailerWrapper';

@controller('/users')
class UserRoutes {
    
    constructor(@inject(TYPES.IUserService) private userService: IUserService, @inject(TYPES.INodeMailerWrapper) private nodeMailerWrapper: NodeMailerWrapper) {
    }

    @httpGet('/', passport.authenticate('jwt', { session: false }))
    async getAllUsers(req: Request, res: Response, next: NextFunction) {
        try {
            await handleGetAllUsersRequest(req, res, this.userService);
        } catch (err) {
            return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }



    @httpGet('/profile', passport.authenticate('jwt', { session: false }))
    getUserProfile(req: Request, res: Response) {
        handleProfileRequest(req, res);
    }

    @httpGet('/confirmEmail/:token')
    async confirmEmail(req: Request, res: Response) {
        try {
            await handleConfirmEmailRequest(req, res, this.userService);
        } catch (err) {
            console.log(err);
            return res.send('<h1>Confirmation failed...</h1>')
        }
    }

    @httpGet('/byPostId/:postId')
    async getUserByPostId(req: Request, res: Response) {
        try {
            await handelGetUserByPostId(req, res, this.userService);
        } catch (err) {
            res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpGet('/:id', passport.authenticate('jwt', { session: false }))
    async getUserById(req: Request, res: Response) {
        try {
            await handleGetUserById(req, res, this.userService);
        } catch (err) {
            return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpPost('/register')
    async registerUser(req: Request, res: Response) {
        try {
            await handleRegisterRequest(req, res, this.userService, this.nodeMailerWrapper);
        } catch (err) {
            return res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpPost('/authenticate')
    async authenticateUser(req: Request, res: Response) {
        try {
            await handleAuthenticateRequest(req, res, this.userService);
        } catch (err) {
            return res.status(500).send({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpPost('/uploadProfileImageUrl', passport.authenticate('jwt', { session: false }))
    async uploadProfileImageUrl(req: Request, res: Response) {
        try {
            await handleUploadProfileImageUrlRequest(req, res, this.userService);
        } catch (err) {
            res.json({ errorMessage: err.message, errorStackTrace: err.stack });
        }
    }

    @httpPost('/uploadImage', passport.authenticate('jwt', { session: false }))
    async uploadImage(req: Request, res: Response) {
        await handleUploadProfileImageRequest(req, res, this.userService);
    }
}