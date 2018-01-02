// //During the test the env variable is set to test
// import Role from '../../models/domain/Role';
// process.env.NODE_ENV = 'test';

// const {ObjectId} = require('mongodb');
// import { ObjectId } from 'mongodb';
import User from "../../models/domain/user";
import Post from '../../models/domain/post';
import * as chai from 'chai';
let expect = chai.expect;

function createTestPost(): Post {
    return new Post(
        1,
        "Test post title",
        "Test short body",
        "Test body",
        0,
        1,
    );
};

function createTestPostWithNoUserId(): Post {
    return new Post(
        1,
        "Test post title",
        "Test short body",
        "Test body",
        0,
        null,
    );
};

function createTestPostWithNoTitle(): Post {
    return new Post(
        2,
        null,
        "Test short body",
        "Test body",
        0,
        1,
    );
};

function createTestPostWithNoBody(): Post {
    return new Post(
        3,
        "Test post title",
        "Test short body",
        null,
        0,
        1,
    );
};

function createTestPostOnlyWithTitleAndBody(): Post {
    return new Post(
        4,
        "Test post title",
        null,
        "Test short body",
        null,
        1,
    );
};

// function createAnotherTestPost() {
//     return new PostModel({
//         user_id: new ObjectId("59ad7615a1c3832c3a15fae9"),
//         date: new Date(),
//         title: 'Demo Title 2',
//         short_body: 'A short 2...',
//         body: 'A short description of the body 2',
//         likes: 2,
//         tags: [],
//         category: []
//     });
// };

// function createTestUser(): IUser {
//     return new UserModel({
//         role: Role.Human,
//         first_name: "test2 first",
//         last_name: "test2 last",
//         email: "test2@test.com",
//         username: "test2 username",
//         password: "pass"
//     });
// };

beforeEach((done) => { //Before each test we empty the database
    // PostModel.remove({}, (err) => {
        done();
    // });
});

describe('Post model', () => {
    it('should throw an error if the post title is empty', () => {
        expect(createTestPostWithNoTitle).to.throw("A post should have a title");
    });

    it('should throw an error if the user id is empty', () => {
        expect(createTestPostWithNoUserId).to.throw("A post should have a user id");
    });

    it('should throw an error if the post body is empty', () => {
        expect(createTestPostWithNoBody).to.throw("A post should have a body text");
    });

    it('should create a post with 0 likes and a short body created by the 20 first characters of body, if the short body and likes are null', () => {
        let post = createTestPostOnlyWithTitleAndBody();
        expect(post.likes).to.equal(0);
        expect(post.short_body).to.equal(post.body.substring(0,20));
    });

    it('should have a static function to convert Post to PostResponseDTO', () => {
        expect(Post.toPostResponse).to.be.a('function');
    });

    it('should have a static function to convert Post to PostArrayResponseDTO', () => {
        expect(Post.toPostArrayResponse).to.be.a('function');
    });
    
    
    
    // it('should get all posts', (done) => {
    //     let post = createTestPost();

    //     PostClass.addPost(post, (err, storedPost) => {
    //         PostClass.getPosts((err, retrievedPosts) => {
    //             expect(retrievedPosts.length).to.equal(1);
    //             expect(retrievedPosts.filter(post => storedPost.id === post.id).length).to.equal(1);
    //             done();
    //         });
    //     });
    // });

    // it('should get all posts by user id', (done) => {
    //     let post1 = createTestPost();
    //     let post2 = createAnotherTestPost();
    //     let user = createTestUser();

    //     UserClass.addUser(user, (err, storedUser) => {

    //         post1.user_id = storedUser.id;
    //         post2.user_id = storedUser.id;

    //         PostClass.addPost(post1, (err, storedPost1) => {
    //             PostClass.addPost(post2, (err, storedPost2) => {
    //                 PostClass.getPostsByUserId(storedUser.id, (err, postsByUserId) => {
    //                     expect(postsByUserId.length).to.equal(2);
    //                     expect(postsByUserId.filter(post => post.user_id.toString() === storedUser.id).length).to.equal(2);
    //                     done();
    //                 })
    //             });
    //         })
    //     });
    // })

    // it('should get a post by its id', () => {
    //     let testPost = createTestPost();

    //     PostClass.getPostById(testPost.id, (err, storedPost) => {
    //         expect(storedPost.id).to.equal(testPost.id);
    //     })
    // })
});