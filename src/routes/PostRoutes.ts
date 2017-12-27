import * as express from 'express';
import { IPost, PostClass, PostModel } from '../models/domain/post';
import { ObjectId } from 'mongodb';

let router = express.Router();

router.post('/add', (req, res, next) => {

    const newPost = new PostModel({
        user_id: req.body['user_id'],
        date: new Date(req.body['date']),
        title: req.body['title'],
        short_body: req.body['short_body'],
        body: req.body['body'],
        likes: 0,
        tags: [],
        category: []
    });
    
    PostClass.addPost(newPost, (err, post:IPost) => {
        if (err) {
            res.json({ success: false, msg: "Failed to add post" });
        } else {
            res.json({ success: true, postID: post._id, msg: "Post added" });
        }
    })
})

router.get('/', (req, res, next) => {
    PostClass.getPosts((err, posts) => {
        res.json({posts: posts});
    })
})

export = router;