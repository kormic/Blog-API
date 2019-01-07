import * as express from 'express';
import * as passport from 'passport';
import { handleAddPost, handleGetPostsByUserId, handleGetAllPosts, handleGetPostByPostId, handleSetLikeRequest, handleGetPostLikeStatusRequest, handleGetPostLikesRequest, handleGetPostsByCategoryId } from '../Controllers/PostsController/index';

let router = express.Router();

router.post('/add', passport.authenticate('jwt', { session: false }), handleAddPost);

router.get('/user/:userId', passport.authenticate('jwt', { session: false }), handleGetPostsByUserId);

router.get('/category/:categoryId/', handleGetPostsByCategoryId);

router.get('/', handleGetAllPosts);

router.get('/:postId', handleGetPostByPostId);

router.post('/like', passport.authenticate('jwt', { session: false }), handleSetLikeRequest)

router.get('/like/:postId', passport.authenticate('jwt', { session: false }), handleGetPostLikeStatusRequest)

router.get('/likes/:postId', handleGetPostLikesRequest)

export = router;