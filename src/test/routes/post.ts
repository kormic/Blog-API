import * as express from 'express';
import { IPost, PostClass, PostModel } from '../../models/post';
import { ObjectId } from 'mongodb';

//Require the dev-dependencies
import * as chai from 'chai';
import chaiHttp = require('chai-http');

// let server = require('../../../app');
import App = require('../../../app');
let should = chai.should();

let server = App.default.app;

chai.use(chaiHttp);

function createTestPost(): IPost {
    return new PostModel({
        user_id: new ObjectId('qazwsx'),
        date: new Date(),
        title: 'test post title',
        short_body: "short body test",
        body: 'full body test',
        likes: 5,
        tags: [],
        category: []
    })
}

function createTestPostObject(): Object {
    let testPost = {
        role: 'human',
        "first_name": "test1",
        "last_name": "test1 last",
        "email": "test1@test.com",
        "username": "test1 username",
        "password": "test1 pass"
    };
    return testPost;
}

describe('Post routes', () => {
    beforeEach((done) => {
        PostModel.remove({}, () => {
            done();
        })
    })

    it('should add a demo post', (done) => {
        let testPostObject = createTestPostObject();
        chai.request(server)
            .post('/posts/add')
            .send(testPostObject)
            .end((err, res) => {
                res.should.have.status(200);
                res.body.should.be.a('object');
                res.body.should.have.property('success', true);
                res.body.should.have.property('msg', 'Post added')
                done();
            })
    })
})

// router.post('/add', (req, res, next) => {

//     const newPost = new PostModel({
//         user_id: new ObjectId("59ad7615a1c3832c3a15fae9"),
//         date: new Date(),
//         title: 'Demo Title',
//         short_body: 'A short...',
//         body: 'A short description of the body',
//         likes: 0,
//         tags: [],
//         category: []
//     });

//     PostClass.addPost(newPost, (err, posts) => {
//         if (err) {
//             console.log(err);
//             res.json({ success: false, msg: "Failed to add post" });
//         } else {
//             res.json({ success: true, msg: "Post added" });
//         }
//     })
// })

// router.get('/', (req, res, next) => {
//     PostClass.getPosts((err, posts) => {
//         res.json({posts: posts});
//     })
// })