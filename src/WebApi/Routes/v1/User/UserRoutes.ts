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
  handleRegisterRequest,
  handleAuthenticateRequest,
  handleProfileRequest,
  handleGetAllUsersRequest,
  handleGetUserById,
  handleUploadProfileImageUrlRequest,
  handleUploadProfileImageRequest,
  handelGetUserByPostId,
  handleConfirmEmailRequest,
  handleSendEmailRequest,
  handleResetPasswordRequest
} from '../../../Controllers/UserController';
import TYPES from '../../../../Helpers/DI/Types';
import IUserService from '../../../../Application.Services/User/IUserService';
import INodeMailerWrapper from '../../../../Helpers/NodeMailer/INodeMailerWrapper';
import { handleError } from '../utils';
import { ROUTES } from '../../../../constants';
import { AuthenticatedRequest } from '../../../../Domain/Models/User/AuthenticatedRequest';
import { JwtAuthMiddleware } from '../../../Middleware/JwtAuthMiddleware';

@Controller(`${ROUTES.API_ROOT}/${ROUTES.API_VERSION.V1}/users`)
export class UserRouteV1 {
  constructor(
    @inject(TYPES.IUserService) private userService: IUserService,
    @inject(TYPES.INodeMailerWrapper)
    private nodeMailerWrapper: INodeMailerWrapper,
    @inject(TYPES.JWT) private jwt: unknown,
    @inject(TYPES.MulterFactory) private multerFactory,
    @inject(TYPES.StorageOptions) private storageOptions,
    @inject(TYPES.PromisifyMulter) private promisifyMulter
  ) {}

  @Get('/')
  @ApplyMiddleware(JwtAuthMiddleware)
  async getAllUsers(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleGetAllUsersRequest(
        req,
        res,
        this.userService
      );

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Get('/profile')
  @ApplyMiddleware(JwtAuthMiddleware)
  getUserProfile(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    const response = handleProfileRequest(req);

    res.send(response);
  }

  @Get('/confirmEmail/:token')
  async confirmEmail(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleConfirmEmailRequest(
        req,
        res,
        this.userService,
        this.jwt
      );

      res.redirect(response);
    } catch {
      return res.status(400).send('<h1>Confirmation failed...</h1>');
    }
  }

  @Get('/byPostId/:postId')
  async getUserByPostId(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handelGetUserByPostId(req, res, this.userService);

      res.status(200).send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Get('/:id')
  @ApplyMiddleware(JwtAuthMiddleware)
  async getUserById(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleGetUserById(req, res, this.userService);

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Post('/register')
  async registerUser(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleRegisterRequest(
        req,
        res,
        this.userService,
        this.nodeMailerWrapper,
        this.jwt
      );

      res.status(201).send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Post('/authenticate')
  async authenticateUser(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleAuthenticateRequest(
        req,
        res,
        this.userService,
        this.jwt
      );

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Post('/uploadProfileImageUrl')
  @ApplyMiddleware(JwtAuthMiddleware)
  async uploadProfileImageUrl(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleUploadProfileImageUrlRequest(
        req,
        res,
        this.userService
      );

      res.send(response);
    } catch (err) {
      return handleError(err, res);
    }
  }

  @Post('/uploadImage')
  @ApplyMiddleware(JwtAuthMiddleware)
  async uploadImage(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleUploadProfileImageRequest(
        req,
        res,
        this.userService,
        this.multerFactory,
        this.storageOptions,
        this.promisifyMulter
      );

      res.send(response);
    } catch (error) {
      handleError(error, res);
    }
  }

  // TODO: This endpoint should be renamed to something more specific.
  // It sends the email to reset the user's password
  @Post('/sendEmail')
  async sendEmail(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleSendEmailRequest(
        req,
        res,
        this.userService,
        this.nodeMailerWrapper,
        this.jwt
      );

      res.send({ success: response });
    } catch (err) {
      return res.status(500).send(err);
    }
  }

  // TODO: This endpoint should probably be a PUT request
  @Post('/resetPassword')
  @ApplyMiddleware(JwtAuthMiddleware)
  async resetPassword(
    @HttpRequest() req: AuthenticatedRequest,
    @HttpResponse() res: Response
  ) {
    try {
      const response = await handleResetPasswordRequest(
        req,
        res,
        this.userService
      );

      res.send(response);
    } catch (err) {
      return res.status(500).send(err);
    }
  }
}
