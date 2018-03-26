import * as express from 'express';
import * as passport from 'passport';
import * as jwt from 'jsonwebtoken';
import PostService from '../services/PostService';
import Post from '../models/domain/Post';
import AddPostDTO from '../models/dto/AddPostDTO';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import PostRepository from '../repositories/PostRepository';
import { handleAddPost, handleGetPostsByUserId, handleGetPostByPostId, handleSetLikeRequest, handleGetPostLikeStatusRequest, handleGetPostLikesRequest, handleGetPostsByCategoryId } from '../Controllers/PostsController/index';
import IPostService from '../interfaces/IPostService';

let router = express.Router();

router.post('/add', passport.authenticate('jwt', { session: false }), handleAddPost);

router.get('/user/:userId', passport.authenticate('jwt', { session: false }), handleGetPostsByUserId);

router.get('/category/:categoryId/', handleGetPostsByCategoryId);

router.get('/:postId', handleGetPostByPostId);

router.post('/like', passport.authenticate('jwt', { session: false }), handleSetLikeRequest)

router.get('/like/:postId', passport.authenticate('jwt', { session: false }), handleGetPostLikeStatusRequest)

router.get('/likes/:postId', handleGetPostLikesRequest)

export = router;