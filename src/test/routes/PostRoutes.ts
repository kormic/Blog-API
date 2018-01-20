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
import AddPostDTO from '../../models/dto/AddPostDTO';
import Post from '../../models/domain/Post';
import IUserService from '../../interfaces/IUserService';
import IPostService from '../../interfaces/IPostService';

let should = chai.should();
chai.use(chaiHttp);

function createTestAddPostDTO(): AddPostDTO {
    return {
        user_id: 1,
        title: 'test post title',
        short_body: 'short body test',
        body: 'full body test',
    }
}

function createTestPost(): Post {
    return new Post(
        1,
        'test post title',
        'short body test',
        'full body test',
        0,
        1
    )
}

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
class userServiceDouble implements IUserService {
    getAll(): Promise<any> {
        return null;
    }

    getById(id: number): Promise<any> { return null; }

    getByUsername(username: string): Promise<any> { return null; }

    getByEmail(email: string): Promise<any> { return null; }

    insertUser(user: RegisterUserDTO): Promise<any> { return null; }

    comparePassword(candidatePassword: string, hash: string): Promise<any> { return null; }
}
class postServiceDouble implements IPostService {
    getPostsByUserId(userId: number): Promise<Post[]> { return null }
    addPost(newPost: AddPostDTO): Promise<any> { return null }
}

let serverTest: ServerTest;
let server: express.Application
let mockUserService: IUserService = new userServiceDouble();
let mockPostService: IPostService = new postServiceDouble();
let demoJWT = 'jwt eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJJZCI6MSwiaWF0IjoxNTE2MjExMzc2LCJleHAiOjE1MTY4MTYxNzZ9.cQOi03MAw8Y3M0EXW-XDvGte6fGgpMkwRhdHEYqHQ4c'

describe('Post routes', () => {
    
    beforeEach(() => {
        serverTest = new ServerTest(mockUserService, mockPostService);
        server = serverTest.app;
    });

    afterEach(() => {
        serverTest.closeServer();
    });

    describe('success cases', () => {
        it('should add a demo post', (done) => {
            let testAddPostDTO = createTestAddPostDTO();
            let stub = sinon.stub(mockPostService, "addPost").callsFake((post) => {
                return Promise.resolve(createTestPost());
            });
            chai.request(server)
                .post('/posts/add')
                .set('authorization', demoJWT)
                .send(testAddPostDTO)
                .end((err, res) => {
                    res.should.have.status(200);
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', true);
                    res.body.should.have.property('msg', 'Post added');
                    done();
            });
        });
    });
    describe('error cases', () => {
        it('should return a response with success property false and msg Required fields are missing', (done) => {
            let testAddPostDTO = createTestAddPostDTO();
            testAddPostDTO.user_id = null;

            chai.request(server)
                .post('/posts/add')
                .set('authorization', demoJWT)
                .send(testAddPostDTO)
                .end((err, res) => {
                    res.should.have.status(200);
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', false);
                    res.body.should.have.property('msg', 'Required fields are missing');
                    done();
            });
        });
    });
});

    // it('should return success false if a required field is missing', (done) => {
        // let testObjectWithMissingFields = createTestPostObjectWithMissingField();
        
        // chai.request(server)
        //     .post('/posts/add')
        //     .send(testObjectWithMissingFields)
        //     .end((err, res) => {
        //         res.should.have.status(200);
        //         res.body.should.be.a('object');
        //         res.body.should.have.property('success', false);
        //         res.body.should.have.property('msg', 'Failed to add post');
                // done();
        //     });
    // });

    // it('should get all posts', (done) => {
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
                    // done();                        
    //             });

    //         });

    //     });
    // });
// });