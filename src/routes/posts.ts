import * as express from 'express';
import { PostModel, PostClass } from '../models/post';
import { ObjectId } from 'mongodb';

let router = express.Router();

router.post('/add', (req, res, next) => {

    const newPost = new PostModel({
        user_id: new ObjectId("59ad7615a1c3832c3a15fae9"),
        date: new Date(),
        title: 'Demo Title',
        short_body: 'A short...',
        body: 'A short description of the body',
        likes: 0,
        tags: [],
        category: []
    });

    PostClass.addPost(newPost, (err, posts) => {
        if (err) {
            console.log(err);
            res.json({ success: false, msg: "Failed to add post" });
        } else {
            res.json({ success: true, msg: "Post added" });
        }
    })
})

router.get('/', (req, res, next) => {
    PostClass.getPosts((err, posts) => {
        res.json({posts: posts});
    })
})

export = router;