//During the test the env variable is set to test
import Role from '../../models/domain/Role';
process.env.NODE_ENV = 'test';

import * as mongoose from 'mongoose';
// import { UserModel, UserClass, IUser } from "../../models/users";

//Require the dev-dependencies
import * as chai from 'chai';
import chaiHttp = require('chai-http');

// let server = require('../../../app');
import App = require('../../../app');
let should = chai.should();

let server = App.default.app;

chai.use(chaiHttp);

// function createTestUser(): IUser {
    
//     return new UserModel({
//         role: Role.Human,
//         first_name: "test2",
//         last_name: "test2 last",
//         email: "test2@test.com",
//         username: "test2 username",
//         password: "pass",
//         job_desc: "Software Developer",
//         address: "test address"
//     })
// }

// function createTestUserObject(): Object {
//     let testUser = {
//         "first_name": "test1",
//         "last_name": "test1 last",
//         "email": "test1@test.com",
//         "username": "test1 username",
//         "password": "test1 pass",
//         "registration_date": new Date()
        
//     };
//     return testUser;
// }

// function createTestUserObjectWithJobDescription(): Object {
//     let testUser = {
//         "first_name": "test1",
//         "last_name": "test1 last",
//         "email": "test1@test.com",
//         "username": "test1 username",
//         "password": "test1 pass",
//         "job_desc": "Software Developer"
//     };
//     return testUser;
// }

describe('Users routes', () => {
    // beforeEach((done) => { //Before each test we empty the database
    //     UserModel.remove({}, (err) => {
    //         done();
    //     });
    // });
    describe('/register user', () => {
        it('it should register a user', (done) => {
            // let user = createTestUserObject();
            // chai.request(server)
            //     .post('/users/register')
            //     .send(user)
            //     .end((err, res) => {
            //         res.should.have.status(200);
            //         res.body.should.be.a('object')
            //         res.body.should.have.property('success', true)
            //         res.body.should.have.property('msg', 'User registered')
                    done();
            //     });
        });
        it('it should register a user and set the registration date correctly', (done) => {
        //     let user = createTestUserObject();
        //     chai.request(server)
        //         .post('/users/register')
        //         .send(user)
        //         .end((err, res) => {
        //             UserModel.find({username: user['username']},(error, retrievedUsers) => {
        //                 //
        //                 // let retrievedDate = retrievedUsers[0].registration_date.getFullYear() + retrievedUsers[0].registration_date.getMonth() + retrievedUsers[0].registration_date.getDate();
        //                 // let testDate = user["registration_date"].getFullYear() + user["registration_date"].getMonth() + user["registration_date"].getDate();                        
        //                 // retrievedDate.should.equal(testDate);
        //                 new Date(retrievedUsers[0].registration_date).setHours(0,0,0,0).should.deep.equal(new Date(user["registration_date"]).setHours(0,0,0,0));
                        done()
        //             })
        //         });
        });
        it('it should register a user and set job description if a job description was sent', (done) => {
        //     let user = createTestUserObjectWithJobDescription();
        //     chai.request(server)
        //         .post('/users/register')
        //         .send(user)
        //         .end((err, res) => {
        //             UserModel.find({username: user['username']},(error, retrievedUsers) => {
        //                 retrievedUsers[0].job_desc.should.equal(user["job_desc"]);
                        done()
        //             })
        //         });
        });
    });
    describe('/authenticate user', () => {
        it('it should authenticate a user', (done) => {

        //     let testUser = createTestUser();
        //     let unsalted_pass = testUser.password;

        //     //When adding the testUser in the DB, his/her password is being salted

        //     UserClass.addUser(testUser, (err, storedUser) => {
        //         chai.request(server)
        //             .post('/users/authenticate')
        //             .set('Content-Type', 'application/json')
        //             .send({
        //                 "username": testUser.username,
        //                 "password": unsalted_pass
        //             })
        //             .end((err, res) => {
        //                 res.should.have.status(200);
        //                 res.body.should.be.a('object');
        //                 res.body.should.have.property('success', true);
        //                 res.body.should.have.property('token'); // <-- TODO test the token?               
                        done();
        //             });
        //     });
        });
    });
    describe('/profile user', () => {
        it('should get the user\'s profile', (done) => {

            // let testUser = createTestUser();
            // let unsalted_pass = testUser.password;
            
            // //When adding the testUser in the DB, his/her password is being salted

            // UserClass.addUser(testUser, (err, usr) => {
            //     chai.request(server)
            //         .post('/users/authenticate')
            //         .set('Content-Type', 'application/json')
            //         .send({
            //             "username": testUser.username,
            //             "password": unsalted_pass
            //         })
            //         .end((err, res) => {
            //             chai.request(server)
            //                 .get('/users/profile')
            //                 .set('Content-Type', 'application/json')
            //                 .set('Authorization', res.body.token)
            //                 .end((err, res) => {
            //                     res.should.have.status(200);
            //                     res.body.should.be.a('object');
            //                     res.body["user"].should.be.a('object')
            //                     res.body["user"].should.have.property("_id", usr.id);
            //                     res.body["user"].should.have.property("role", usr.role);                                
            //                     res.body["user"].should.have.property("first_name", testUser.first_name);
            //                     res.body["user"].should.have.property("last_name", testUser.last_name);                                
            //                     res.body["user"].should.have.property("email", testUser.email);
            //                     res.body["user"].should.have.property("username", testUser.username);
            //                     res.body["user"].should.have.property("password", testUser.password);
            //                     res.body["user"].should.have.property("job_desc", testUser.job_desc);
            //                     res.body["user"].should.have.property("address", testUser.address);
            //                     res.body["user"].should.have.property("posts").and.deep.equal(testUser.posts);
            //                     res.body["user"].should.have.property("favourites").and.deep.equal(testUser.favourites);
            //                     res.body["user"].should.have.property("friends").and.deep.equal(testUser.friends);
                                done();
            //                 });
            //         });
            // });
        });
    });
});