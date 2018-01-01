// //During the test the env variable is set to test
import Role from '../../models/domain/Role';
process.env.NODE_ENV = 'test';

// const {ObjectId} = require('mongodb');
import { ObjectId } from 'mongodb';
// import { UserModel, UserClass, IUser } from "../../models/users";
// import { PostModel, PostClass, IPost } from '../../models/post';
import * as chai from 'chai';
let expect = chai.expect;

// function createTestPost(): IPost {
//     return new PostModel({
//         user_id: new ObjectId("59ad7615a1c3832c3a15fae9"),
//         date: new Date(),
//         title: 'Demo Title',
//         short_body: 'A short...',
//         body: 'A short description of the body',
//         likes: 0,
//         tags: [],
//         category: []
//     });
// };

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

describe('Model Post', () => {
    it('should get all posts', (done) => {
        // let post = createTestPost();

        // PostClass.addPost(post, (err, storedPost) => {
        //     PostClass.getPosts((err, retrievedPosts) => {
        //         expect(retrievedPosts.length).to.equal(1);
        //         expect(retrievedPosts.filter(post => storedPost.id === post.id).length).to.equal(1);
                done();
        //     });
        // });
    });

    it('should get all posts by user id', (done) => {
        // let post1 = createTestPost();
        // let post2 = createAnotherTestPost();
        // let user = createTestUser();

        // UserClass.addUser(user, (err, storedUser) => {

        //     post1.user_id = storedUser.id;
        //     post2.user_id = storedUser.id;

        //     PostClass.addPost(post1, (err, storedPost1) => {
        //         PostClass.addPost(post2, (err, storedPost2) => {
        //             PostClass.getPostsByUserId(storedUser.id, (err, postsByUserId) => {
        //                 expect(postsByUserId.length).to.equal(2);
        //                 expect(postsByUserId.filter(post => post.user_id.toString() === storedUser.id).length).to.equal(2);
                        done();
        //             })
        //         });
        //     })
        // });
    })

    it('should get a post by its id', () => {
        // let testPost = createTestPost();

        // PostClass.getPostById(testPost.id, (err, storedPost) => {
        //     expect(storedPost.id).to.equal(testPost.id);
        // })
    })
});