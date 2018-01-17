import * as express from 'express';
import * as passport from 'passport';
import * as jwt from 'jsonwebtoken';
import PostService from '../services/PostService';
import Post from '../models/domain/Post';
import AddPostDTO from '../models/dto/AddPostDTO';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import PostRepository from '../repositories/PostRepository';

let router = express.Router();

router.post('/add', passport.authenticate('jwt', { session: false }), (req, res, next) => {

    const newPost = <AddPostDTO>req.body;

    try {
        let uow = <IUnitOfWork>req.uow;
        let postRepository = new PostRepository(uow);
        let postService = new PostService(postRepository);
        postService.addPost(newPost).then(result => {
            res.json({ success: true, postID: result.insertId, msg: "Post added" });
        })
    } catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
});

router.get('/:userId', passport.authenticate('jwt', { session: false }), (req, res, next) => {

    try {
        let uow = <IUnitOfWork>req.uow;
        let postRepository = new PostRepository(uow);
        let postService = new PostService(postRepository);
        postService.getPostsByUserId(req.params.userId).then((posts: Post[]) => {
            res.json({posts: Post.toPostArrayResponse(posts)});
        })
    } catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
});

export = router;