import * as express from 'express';
import * as passport from 'passport';
import * as jwt from 'jsonwebtoken';
import PostService from '../services/PostService';
import Post from '../models/domain/post';

let router = express.Router();

router.post('/add', (req, res, next) => {

    // const newPost = new PostModel({
    //     user_id: req.body['user_id'],
    //     date: new Date(req.body['date']),
    //     title: req.body['title'],
    //     short_body: req.body['short_body'],
    //     body: req.body['body'],
    //     likes: 0,
    //     tags: [],
    //     category: []
    // });
    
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