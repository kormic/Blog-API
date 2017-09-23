// //During the test the env variable is set to test
// process.env.NODE_ENV = 'test';

// let User = require("../../models/users");
// let expect = require('chai').expect;

// createTestUser = function() {
//         return new User({
//             role:'human',
//             name: "test2",
//             email: "test2@test.com",
//             username: "test2 username",
//             password: "pass"
//         })
//     }
//     // module.exports.getUserById = function(id, callback){
//     //     User.findById(id, callback);
//     // }

// beforeEach((done) => { //Before each test we empty the database
//     User.remove({}, (err) => {
//         done();
//     });
// });

// describe('Model User', () => {
//     it('should get user by id', (done) => {
//         let user = createTestUser();

//         User.addUser(user, (err, storedUser) => {
//             User.getUserById(storedUser.id, (err, retrievedUser) => {
//                 expect(storedUser.id).to.equal(retrievedUser.id);
//                 expect(storedUser.role).to.equal('human');
//                 done();
//             });
//         });
//     });

//     it('should get user by username', (done) => {
//         let user = createTestUser();

//         User.addUser(user, (err, storedUser) => {
//             User.getUserByUsername(storedUser.username, (err, retrievedUser) => {
//                 expect(storedUser.id).to.equal(retrievedUser.id);
//                 done();
//             });
//         });
//     });
// });

// // module.exports.getUserByUsername = function(username, callback){
// //     const query = {username: username};
// //     User.findOne(query, callback);
// // }

// // module.exports.addUser = function(newUser, callback){
// //     bcrypt.genSalt(10, (err, salt) => {
// //         bcrypt.hash(newUser.password, salt, (err, hash) => {
// //             if (err) throw err;
// //             newUser.password = hash;
// //             newUser.save(callback)
// //         });
// //     });
// // }

// // module.exports.comparePassword = function(candidatePassword, hash, callback){
// //     bcrypt.compare(candidatePassword, hash, (err, isMatch) => {
// //         if(err){
// //             throw err;
// //         }
// //         callback(null, isMatch);
// //     })
// // }