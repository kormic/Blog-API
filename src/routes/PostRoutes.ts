import * as express from 'express';
import * as passport from 'passport';
import * as jwt from 'jsonwebtoken';
import PostService from '../services/PostService';
import Post from '../models/domain/post';
import AddPostDTO from '../models/dto/AddPostDTO';

let router = express.Router();

router.post('/add', passport.authenticate('jwt', { session: false }), (req, res, next) => {

    const newPost = <AddPostDTO>req.body;

    try {
        let postService = new PostService(req.uow);
        postService.addPost(newPost).then(result => {
            res.json({ success: true, postID: result.insertId, msg: "Post added" });
        })
    } catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
    
    
    // PostClass.addPost(newPost, (err, post:IPost) => {
    //     if (err) {
    //         res.json({ success: false, msg: "Failed to add post" });
    //     } else {
    //         res.json({ success: true, postID: post._id, msg: "Post added" });
    //     }
    // })
})

router.get('/:userId', passport.authenticate('jwt', { session: false }), (req, res, next) => {

    try {
        let postService = new PostService(req.uow);
        postService.getPostsByUserId(req.params.userId).then((posts: Post[]) => {
            res.json({posts: Post.toPostArrayResponse(posts)});
        })
    } catch (err) {
        res.json({ errorMessage: err.message, errorStackTrace: err.stack });
    }
})

// router.get('/', (req, res, next) => {
//     PostClass.getPosts((err, posts) => {
//         res.json({posts: posts});
//     })
// })

export = router;