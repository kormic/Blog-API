import "reflect-metadata";
//During the test the env variable is set to test
// process.env.NODE_ENV = 'test';
import * as express from 'express';
import * as jwt from 'jsonwebtoken';
import config = require('config');

import * as sinon from 'sinon';

//Require the dev-dependencies
import * as chai from 'chai';
import chaiHttp = require('chai-http');
import RegisterUserDTO from '../../Domain/Dtos/User/RegisterUserDTO';

import AddPostDTO from '../../Domain/Dtos/Post/AddPostDTO';
import Post from '../../Domain/Models/Post/Post';
import IUserService from '../../Application.Services/User/IUserService';
import IPostService from '../../Application.Services/Post/IPostService';
import LikePostDTO from '../../Domain/Dtos/Post/LikePostDTO';

let should = chai.should();
chai.use(chaiHttp);

let createdAt = new Date().toLocaleString();

function createTestAddPostDTO(): AddPostDTO {
    return {
        user_id: 1,
        title: 'test post title',
        short_body: 'short body test',
        body: 'full body test', 
        createdAt: createdAt,
        imageUrl: 'testImageUrl',
        categoryId: -1 
    }
}

function createTestPost(): Post {
    return new Post(
        1,
        'test post title',
        'short body test',
        'full body test',
        0,
        1,
        new Date().toLocaleString(),
        "testImageurl",
        1
    )
}

function createAnotherTestPost(): Post {
    return new Post(
        2,
        'test post title 2',
        'short body test 2',
        'full body test 2',
        0,
        2,
        new Date().toLocaleString(),
        "testImageurl",
        2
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
        return Promise.resolve(null);
    }

    getById(id: number): Promise<any> { return Promise.resolve(null); }

    getByUsername(username: string): Promise<any> { return Promise.resolve(null); }

    getByEmail(email: string): Promise<any> { return Promise.resolve(null); }

    getUserByPostId(postId: number): Promise<any> { return Promise.resolve(null); }

    insertUser(user: RegisterUserDTO): Promise<any> { return Promise.resolve(null); }

    comparePassword(candidatePassword: string, hash: string): Promise<any> { return Promise.resolve(null); }

    setConfirmedEmail(userId: number, confirmed: boolean): Promise<boolean> { return Promise.resolve(false); }

    setProfileImageUrl(userId: number, profileImageUrl: string): Promise<boolean> { return Promise.resolve(false); };
}
class postServiceDouble implements IPostService {
    getAllPosts(): Promise<Post[]> { return Promise.resolve([]); };
    getPostByPostId(postId: number): Promise<Post> { return Promise.resolve(createTestPost()); }
    getPostsByUserId(userId: number): Promise<Post[]> { return Promise.resolve([]); }
    getPostsByCategoryId(categoryId: number): Promise<Post[]> { return Promise.resolve([]); }
    addPost(newPost: AddPostDTO): Promise<any> { return Promise.resolve(null); }
    likePost(userId: number, postId: number, like: boolean): Promise<boolean> { return Promise.resolve(false); }
    getIfUserLikesPostByPostId(userId: number, postId: number): Promise<boolean> { return Promise.resolve(false); }
    getNumberOfPostLikes(postId:number): Promise<number> { return Promise.resolve(-1); }
}

let mockUserService: IUserService = new userServiceDouble();
let mockPostService: IPostService = new postServiceDouble();
const demoJWT = jwt.sign({ "Id": 1 }, config['secret'], { expiresIn: 604800 });

describe.skip('Post routes', () => {
    describe('success cases', () => {
        it('should return Post added when adding a post succeeds', (done) => {
            let testAddPostDTO = createTestAddPostDTO();
            let stub = sinon.stub(mockPostService, "addPost").callsFake((post) => {
                return Promise.resolve(createTestPost());
            });
            // chai.request(server)
            //     .post('/posts/add')
            //     .set('Authorization', "JWT " + demoJWT)
            //     .send(testAddPostDTO)
            //     .end((err, res) => {
            //         res.should.have.status(200);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('success', true);
            //         res.body.should.have.property('msg', 'Post added');
                    done();
            //     });
        });
        it('should get the user\'s posts by his/her id', (done) => {
            let userPosts = [createTestPost()];
            let userId = userPosts[0].user_id;
            let stubPostGetById = sinon.stub(mockPostService, "getPostsByUserId").resolves(Promise.resolve(userPosts));

            // chai.request(server)
            //     .get('/posts/user/' + userId.toString())
            //     .set('Authorization', "JWT " + demoJWT)
            //     .end((err, res) => {
            //         stubPostGetById.calledWith(userId.toString()).should.be.true;
            //         stubPostGetById.restore();
            //         res.should.have.status(200);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('posts');
            //         res.body.posts.length.should.equal(userPosts.length);
            //         res.body.posts.should.deep.equal(Post.toPostArrayResponse(userPosts));
                    done();
            //     });
        });
        it('should get all posts', (done) => {
            let userPosts = [createTestPost(), createAnotherTestPost()];
            let stubPostGetByAllPosts = sinon.stub(mockPostService, "getAllPosts").resolves(Promise.resolve(userPosts));

            // chai.request(server)
            //     .get('/posts/')
            //     .set('Authorization', "JWT " + demoJWT)
            //     .end((err, res) => {
            //         stubPostGetByAllPosts.calledOnce.should.be.true;
            //         stubPostGetByAllPosts.restore();
            //         res.should.have.status(200);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('posts');
            //         res.body.posts.length.should.equal(userPosts.length);
            //         res.body.posts.should.deep.equal(Post.toPostArrayResponse(userPosts));
                    done();
            //     });
        });
        it('should get a post by its id', (done) => {
            let testPost = createTestPost();
            let stubPostGetById = sinon.stub(mockPostService, "getPostByPostId").resolves(Promise.resolve(testPost));

            // chai.request(server)
            //     .get('/posts/' + testPost.id)
            //     .end((err, res) => {
            //         stubPostGetById.calledWith(testPost.id.toString()).should.be.true;
            //         stubPostGetById.restore();
            //         res.should.have.status(200);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('post');
            //         res.body.post.should.deep.equal(Post.toPostResponse(testPost));
                    done();
            //     });
        });
        it('should get posts by a category id', (done) => {
            let userPosts = [createTestPost()];
            let categoryId = userPosts[0].categoryId;
            let stubPostGetByCategoryId = sinon.stub(mockPostService, "getPostsByCategoryId").resolves(Promise.resolve(userPosts));

            // chai.request(server)
            //     .get('/posts/category/' + categoryId.toString())
            //     .set('Authorization', "JWT " + demoJWT)
            //     .end((err, res) => {
            //         stubPostGetByCategoryId.calledWith(categoryId.toString()).should.be.true;
            //         stubPostGetByCategoryId.restore();
            //         res.should.have.status(200);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('posts');
            //         res.body.posts.length.should.equal(userPosts.length);
            //         res.body.posts.should.deep.equal(Post.toPostArrayResponse(userPosts));
                    done();
            //     });
        });
        it('should set the user\s like for the post to true or false', (done) => {
            let testPost = createTestPost();
            let testUserId = testPost.user_id;
            let stubPostServiceLikePost = sinon.stub(mockPostService, "likePost").resolves(Promise.resolve(true));

            let likePostDTO: LikePostDTO = {
                post_id: testPost.id,
                like: true
            }

            // chai.request(server)
            //     .post(`/posts/like`)
            //     .set('Authorization', "JWT " + demoJWT)
            //     .send(likePostDTO)
            //     .end((err, res) => {
            //         stubPostServiceLikePost.calledWith(testUserId, likePostDTO.post_id, likePostDTO.like).should.be.true;
            //         stubPostServiceLikePost.restore();
            //         res.should.have.status(200);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('success', true);
            //         res.body.should.have.property('msg', `Like set to ${likePostDTO.like} for post with post id ${likePostDTO.post_id}`);
                    done();
            //     })
        });
        it('should return the post like status for a user', (done) => {
            let testPost = createTestPost();
            let testUserId = testPost.user_id;
            let stubPostServicePostLikeStatus = sinon.stub(mockPostService, "getIfUserLikesPostByPostId").resolves(Promise.resolve(true));

            // chai.request(server)
            //     .get(`/posts/like/${testPost.id}`)
            //     .set('Authorization', "JWT " + demoJWT)
            //     .end((err, res) => {
            //         stubPostServicePostLikeStatus.calledWith(testUserId, testPost.id.toString()).should.be.true;
            //         stubPostServicePostLikeStatus.restore();
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('like', true);


            //         stubPostServicePostLikeStatus = sinon.stub(mockPostService, "getIfUserLikesPostByPostId").resolves(Promise.resolve(false));

            //         chai.request(server)
            //             .get(`/posts/like/${testPost.id}`)
            //             .set('Authorization', "JWT " + demoJWT)
            //             .end((err, res) => {
            //                 stubPostServicePostLikeStatus.calledWith(testUserId, testPost.id.toString()).should.be.true;
            //                 stubPostServicePostLikeStatus.restore();
            //                 res.body.should.be.a('object');
            //                 res.body.should.have.property('like', false);
                            done();
            //             })
            //     })
        });
        it('should return the number of a post\'s likes', (done) => {
            let testPostId = 1;
            let stubPostServicePostLikeStatus = sinon.stub(mockPostService, "getNumberOfPostLikes").resolves(Promise.resolve(5));

            // chai.request(server)
            //     .get(`/posts/likes/${testPostId}`)
            //     .end((err, res) => {
            //         stubPostServicePostLikeStatus.calledWith(testPostId.toString()).should.be.true;
            //         stubPostServicePostLikeStatus.restore();
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('likes', 5);
                    done();
            //     })
        });
    });
    describe('error cases', () => {
        it('should return a response with success property false and msg Required fields are missing', (done) => {
            let testAddPostDTO = createTestAddPostDTO();
            testAddPostDTO.user_id = -1;

            // chai.request(server)
            //     .post('/posts/add')
            //     .set('authorization', "JWT " + demoJWT)
            //     .send(testAddPostDTO)
            //     .end((err, res) => {
            //         res.should.have.status(200);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('success', false);
            //         res.body.should.have.property('msg', 'Required fields are missing');
                    done();
            //     });
        });
    });
});