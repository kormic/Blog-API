// //During the test the env variable is set to test
// process.env.NODE_ENV = 'test';

// const {ObjectId} = require('mongodb');

// let User = require("../../models/users");
// let Post = require("../../models/post");
// let expect = require('chai').expect;

// createTestPost = function() {
//     return new Post({
//         user_id: ObjectId("59ad7615a1c3832c3a15fae9"),
//         date: new Date(),
//         title: 'Demo Title',
//         short_body: 'A short...',
//         body: 'A short description of the body',
//         likes: 0,
//         tags: [],
//         category: []
//     });
// };

// createAnotherTestPost = function() {
//     return new Post({
//         user_id: ObjectId("59ad7615a1c3832c3a15fae9"),
//         date: new Date(),
//         title: 'Demo Title 2',
//         short_body: 'A short 2...',
//         body: 'A short description of the body 2',
//         likes: 2,
//         tags: [],
//         category: []
//     });
// };

// createTestUser = function() {
//     return new User({
//         role: 'human',
//         name: "test2",
//         email: "test2@test.com",
//         username: "test2 username",
//         password: "pass"
//     });
// };

// beforeEach((done) => { //Before each test we empty the database
//     Post.remove({}, (err) => {
//         done();
//     });
// });

// describe('Model Post', () => {
//     it('should get all posts', (done) => {
//         let post = createTestPost();

//         Post.addPost(post, (err, storedPost) => {
//             Post.getPosts((err, retrievedPosts) => {
//                 expect(retrievedPosts.length).to.equal(1);
//                 expect(retrievedPosts.filter(post => storedPost.id === post.id).length).to.equal(1);
//                 done();
//             });
//         });
//     });

//     it('should get all posts by user id', (done) => {
//         let post1 = createTestPost();
//         let post2 = createAnotherTestPost();
//         let user = createTestUser();

//         User.addUser(user, (err, storedUser) => {
//             console.log(err);
//             post1.user_id = storedUser.id;
//             post2.user_id = storedUser.id;

//             Post.addPost(post1, (err, storedPost1) => {
//                 Post.addPost(post2, (err, storedPost2) => {
//                     Post.getPostsByUserId(storedUser.id, (err, postsByUserId) => {
//                         expect(postsByUserId.length).to.equal(2);
//                         expect(postsByUserId.filter(post => post.user_id.toString() === storedUser.id).length).to.equal(2);
//                         done();
//                     })
//                 });
//             })
//         });
//     })

//     it('should get a post by its id', () => {
//         let testPost = createTestPost();

//         Post.getPostById(testPost.id, (err, storedPost) => {
//             expect(storedPost.id).to.equal(testPost.id);
//         })
//     })
// });