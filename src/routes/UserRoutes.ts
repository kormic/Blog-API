import Role from '../models/domain/Role';
import * as express from 'express';
import * as passport from 'passport';
import * as jwt from 'jsonwebtoken';
import config = require('config');

import IUserService from '../interfaces/IUserService';
import UserService from '../services/UserService';
import User from '../models/domain/User';
import RegisterUserDTO from '../models/dto/RegisterUserDTO';
import ProfileUserResponseDTO from '../models/dto/ProfileUserResponseDTO';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import UserRepository from '../repositories/UserRepository';
import IUserRepository from '../interfaces/IUserRepository';
import { 
    UserController, 
    handleRegisterRequest, 
    handleAuthenticateRequest, 
    handleProfileRequest, 
    handleGetAllUsersRequest, 
    handleGetUserById, 
    handleUploadProfileImageUrlRequest,
    handleUploadProfileImageRequest,
    handelGetUserByPostId
} from '../Controllers/UserController/index';

let router = express.Router();

router.post('/register',handleRegisterRequest);
router.post('/authenticate', handleAuthenticateRequest);
router.get('/profile', passport.authenticate('jwt', { session: false }), handleProfileRequest);
router.get('/', passport.authenticate('jwt', { session: false }), handleGetAllUsersRequest);
router.get('/:id', passport.authenticate('jwt', { session: false }), handleGetUserById);
router.get('/byPostId/:postId', handelGetUserByPostId);
router.post('/uploadProfileImageUrl', passport.authenticate('jwt', { session: false }), handleUploadProfileImageUrlRequest);
router.use('/uploadImage', passport.authenticate('jwt', { session: false }), handleUploadProfileImageRequest);

export = router;