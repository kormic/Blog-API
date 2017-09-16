const express = require('express');
const router = express.Router();
const Post = require('../models/post');
const {ObjectId} = require('mongodb');

router.post('/add', (req, res, next) => {

    const newPost = new Post({
        user_id: ObjectId("59ad7615a1c3832c3a15fae9"),
        date: new Date(),
        title: 'Demo Title',
        short_body: 'A short...',
        body: 'A short description of the body',
        likes: 0,
        tags: [],
        category: []
    });

    Post.addPost(newPost, (err, posts) => {
        if (err) {
            console.log(err);
            res.json({ success: false, msg: "Failed to add post" });
        } else {
            res.json({ success: true, msg: "Post added" });
        }
    })
})

router.get('/', (req, res, next) => {
    Post.find({}, (err, posts) => {
        res.json({posts: posts});
    })
})

module.exports = router;