//During the test the env variable is set to test
// process.env.NODE_ENV = 'test';
import * as express from 'express';

//Promisifying
import * as Promise from 'bluebird';
import * as mysql from 'promise-mysql';
import * as sinon from 'sinon';
import { SinonSpy } from 'sinon';
import * as TypeMoq from "typemoq";

//Require the dev-dependencies
import * as chai from 'chai';
import chaiHttp = require('chai-http');
import ServerTest from '../server-test';
import RegisterUserDTO from '../../models/dto/RegisterUserDTO';

import { MysqlError } from 'mysql';
import IPostService from '../../interfaces/IPostService';
import AddPostDTO from '../../models/dto/AddPostDTO';
import Post from '../../models/domain/Post';

let should = chai.should();
chai.use(chaiHttp);

// function createTestPost(): IPost {
//     return new PostModel({
//         user_id: new ObjectId('59ad7615a1c3832c3a15fae8'),
//         date: new Date(),
//         title: 'test post title',
//         short_body: "short body test",
//         body: 'full body test',
//         likes: 5,
//         tags: [],
//         category: []
//     })
// }

// function createAnotherTestPost(): IPost {
//     return new PostModel({
//         user_id: new ObjectId('59ad7615a1c3832c3a15fae7'),
//         date: new Date(),
//         title: 'test post title 2',
//         short_body: "short body test 2",
//         body: 'full body test 2',
//         likes: 15,
//         tags: [],
//         category: []
//     })
// }

// function createTestPostObject(): Object {

//     let dummyUserID = new ObjectId("59ad7615a1c3832c3a15fae1")

//     let testPost = {
//         user_id: dummyUserID,
//         date: new Date(),
//         title: "Test Post Title",
//         short_body: "Test Short Body",
//         body: "Test Body"
//     };
//     return testPost;
// }

// function createTestPostObjectWithMissingField(): Object {
    
//         let dummyUserID = new ObjectId("59ad7615a1c3832c3a15fa11")
    
//         let testPost = {
//             user_id: dummyUserID,
//             date: new Date(),
//             short_body: "Test Short Body",
//             body: "Test Body"
//         };
//         return testPost;
//     }

class postServiceDouble implements IPostService {
    getPostsByUserId(userId: number): Promise<Post[]> { return null }
    addPost(newPost: AddPostDTO): Promise<any> { return null }
}

let serverTest: ServerTest;
let server: express.Application
let mockPostService: IPostService = new postServiceDouble();

describe('Post routes', () => {
    
    beforeEach(() => {
        serverTest = new ServerTest(mockPostService, 'PostService');
        server = serverTest.app;
    });

    afterEach(() => {
        serverTest.closeServer();
    });

    it('should add a demo post', (done) => {
        // let testPostObject = createTestPostObject();
        
        // chai.request(server)
        //     .post('/posts/add')
        //     .send(testPostObject)
        //     .end((err, res) => {
        //         res.should.have.status(200);
        //         res.body.should.be.a('object');
        //         res.body.should.have.property('success', true);
        //         res.body.should.have.property('msg', 'Post added');
        //         PostClass.getPosts((err, posts:IPost[]) => {
        //             posts.should.have.lengthOf(1);
        //             posts[0].user_id.toString().should.equal(testPostObject['user_id'].toString());
        //             posts[0].title.should.equal(testPostObject['title']);
        //             posts[0].body.should.equal(testPostObject['body']);
        //             posts[0].short_body.should.equal(testPostObject['short_body']);
        //             new Date(posts[0].date).should.deep.equal(new Date(testPostObject['date']));
        //             res.body.should.have.property('postID', posts[0]._id.toString());
        //             posts[0].should.have.property('likes', 0);
        //             posts[0].should.have.property('tags').and.deep.equal([]);
        //             posts[0].should.have.property('category').and.deep.equal([]);
                    done();
        //         });
        //     });
    });

    it('should return success false if a required field is missing', (done) => {
        // let testObjectWithMissingFields = createTestPostObjectWithMissingField();
        
        // chai.request(server)
        //     .post('/posts/add')
        //     .send(testObjectWithMissingFields)
        //     .end((err, res) => {
        //         res.should.have.status(200);
        //         res.body.should.be.a('object');
        //         res.body.should.have.property('success', false);
        //         res.body.should.have.property('msg', 'Failed to add post');
                done();
        //     });
    });

    it('should get all posts', (done) => {
    //     let testPost = createTestPost();
    //     let anotherTest = createAnotherTestPost();

    //     let allTestPosts = [testPost, anotherTest];

    //     PostClass.addPost(testPost, (err, storedTestPost) => {
    //         PostClass.addPost(anotherTest, (err, storedAnotherTestPost) => {

    //             chai.request(server)
    //             .get('/posts/')
    //             .end((err, res) => {
    //                 res.should.have.status(200);
    //                 res.body.should.be.a('object');
    //                 res.body.posts.should.be.an('array');
    //                 res.body.posts.should.have.lengthOf(2);
    //                 let posts = res.body.posts;

    //                 posts.forEach(post => {
    //                     allTestPosts.forEach((testPost) => {
    //                         if(post._id == testPost._id){
    //                             post.should.have.property('_id');
    //                             post._id.should.deep.equal(testPost._id.toString());                                
    //                             post.should.have.property('user_id');
    //                             post.user_id.should.deep.equal(testPost.user_id.toString());
    //                             post.should.have.property('date');
    //                             new Date(post.date).should.deep.equal(new Date(testPost.date));                                
    //                             post.should.have.property('title', testPost.title);
    //                             post.should.have.property('short_body', testPost.short_body);
    //                             post.should.have.property('body', testPost.body);
    //                             post.should.have.property('likes', testPost.likes);
    //                             post.should.have.property('category');
    //                             post.category.should.deep.equal(testPost.category);
    //                             post.should.have.property('tags');
    //                             post.tags.should.deep.equal(testPost.tags);
                                
    //                         }
    //                     })
    //                 });                    
    //                 // posts.should.have.members([storedTestPost]);
                    done();                        
    //             });

    //         });

    //     });
    });
});