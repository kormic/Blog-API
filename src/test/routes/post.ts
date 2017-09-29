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
        user_id: new ObjectId('59ad7615a1c3832c3a15fae8'),
        date: new Date(),
        title: 'test post title',
        short_body: "short body test",
        body: 'full body test',
        likes: 5,
        tags: [],
        category: []
    })
}

function createAnotherTestPost(): IPost {
    return new PostModel({
        user_id: new ObjectId('59ad7615a1c3832c3a15fae7'),
        date: new Date(),
        title: 'test post title 2',
        short_body: "short body test 2",
        body: 'full body test 2',
        likes: 15,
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

    it('should get all posts', (done) => {
        let testPost = createTestPost();
        let anotherTest = createAnotherTestPost();

        let allTestPosts = [testPost, anotherTest];

        PostClass.addPost(testPost, (err, storedTestPost) => {
            PostClass.addPost(anotherTest, (err, storedAnotherTestPost) => {

                chai.request(server)
                .get('/posts/')
                .end((err, res) => {
                    res.should.have.status(200);
                    res.body.should.be.a('object');
                    res.body.posts.should.be.an('array');
                    res.body.posts.should.have.lengthOf(2);
                    let posts = res.body.posts;

                    posts.forEach(post => {
                        allTestPosts.forEach((testPost) => {
                            if(post._id == testPost._id){
                                post.should.have.property('_id');
                                post._id.should.deep.equal(testPost._id.toString());                                
                                post.should.have.property('user_id');
                                post.user_id.should.deep.equal(testPost.user_id.toString());
                                post.should.have.property('date');
                                new Date(post.date).should.deep.equal(new Date(testPost.date));                                
                                post.should.have.property('title', testPost.title);
                                post.should.have.property('short_body', testPost.short_body);
                                post.should.have.property('body', testPost.body);
                                post.should.have.property('likes', testPost.likes);
                                post.should.have.property('category');
                                post.category.should.deep.equal(testPost.category);
                                post.should.have.property('tags');
                                post.tags.should.deep.equal(testPost.tags);
                                
                            }
                        })
                    });                    
                    // posts.should.have.members([storedTestPost]);
                    done();                        
                });

            });

        });
    });
});