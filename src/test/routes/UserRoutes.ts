//During the test the env variable is set to test
// process.env.NODE_ENV = 'test';
import * as express from 'express';

import * as TypeMoq from "typemoq";

//Promisifying
import * as Promise from 'bluebird';
import * as mysql from 'promise-mysql';
import * as sinon from 'sinon';

import { MysqlError } from 'mysql';

//Require the dev-dependencies
import * as chai from 'chai';
import chaiHttp = require('chai-http');
import ServerTest from '../server-test';
import RegisterUserDTO from '../../models/dto/RegisterUserDTO';

import User from '../../models/domain/user';
import UserService from '../../services/UserService';
import { createRepository, createService, handleRegister } from '../../Controllers/UserController'
import { SinonSpy } from 'sinon';
import IUserService from '../../interfaces/IUserService';

function createTestUser(): User {
    
    return new User(
        1,
        "first_name",
        "last_name",
        "test@test.com",
        "test username",
        "test pass",
        "test job_desc",
        "test address",
        111111111,
        new Date()
    )
}

function createRegisterUserDTO(): RegisterUserDTO {
    let registerUserDTO = {
        "first_name": "test",
        "last_name": "test last",
        "email": "test@test.com",
        "username": "test username",
        "password": "test pass",
        "job_desc": "test job_desc",
        "address": "test address",
        "mobile": 111111111        
    };
    return registerUserDTO;
}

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

let should = chai.should();
chai.use(chaiHttp);

let serverTest: ServerTest;
let server: express.Application


class mock implements IUserService {
    getAll(): Promise<any> {

    }

    getById(id: number): Promise<any> {
    }

    getByUsername(username: string): Promise<any> {
    }

    getByEmail(email: string): Promise<any> {
    }

    insertUser(user: RegisterUserDTO): Promise<any> {
    }

    comparePassword(candidatePassword: string, hash: string): Promise<any> {
    }
}

let mockService: IUserService = new mock();

describe('Users routes', () => {
    
    beforeEach(() => {
        serverTest = new ServerTest(mockService);
        server = serverTest.app;
    });

    afterEach(() => {
        serverTest.closeServer();
      });

    describe('/register route error messages', () => {
        describe('error cases', () => {
            it('should return a response with success property false and msg Username must have at least 3 characters', (done) => {
                let registerUserDTO = createRegisterUserDTO();
                registerUserDTO.username = "te";
                chai.request(server)
                    .post('/users/register')
                    .send(registerUserDTO)
                    .end((err, res) => {
                        res.should.have.status(200);
                        res.body.should.be.a('object');
                        res.body.should.have.property('success', false);
                        res.body.should.have.property('msg', 'Username must have at least 3 characters.');
                        done();
                    });
            });
            it('should return a response with success property false and msg password must have have at least 8 characters', (done) => {
                let registerUserDTO = createRegisterUserDTO();
                registerUserDTO.password = "";
                chai.request(server)
                    .post('/users/register')
                    .send(registerUserDTO)
                    .end((err, res) => {
                        res.should.have.status(200);
                        res.body.should.be.a('object');
                        res.body.should.have.property('success', false);
                        res.body.should.have.property('msg', 'Password must have at least 8 characters.');
                        done();
                    });
            });
            it('it should return a response with success property false and msg property username exists', (done) => {
                let registerUserDTO = createRegisterUserDTO();
                let stub = sinon.stub(mockService, "getByUsername").callsFake((user) => {
                    return Promise.resolve(createTestUser());
                });
                chai.request(server)
                    .post('/users/register')
                    .send(registerUserDTO)
                    .end((err, res) => {
                        stub.calledOnce.should.be.true;
                        stub.restore();
                        res.should.have.status(200);
                        res.body.should.be.a('object');
                        res.body.should.have.property('success', false);
                        res.body.should.have.property('msg', 'This username already exists');
                        done();
                    });
            });
            it('it should return a response with success property false and msg property email exists', (done) => {
                let registerUserDTO = createRegisterUserDTO();
                let stubUsername = sinon.stub(mockService, "getByUsername").callsFake((user) => {
                    return Promise.resolve(null);
                });
                let stubEmail = sinon.stub(mockService, "getByEmail").callsFake((user) => {
                    return Promise.resolve(createTestUser());
                });
                chai.request(server)
                    .post('/users/register')
                    .send(registerUserDTO)
                    .end((err, res) => {
                        stubEmail.restore();
                        stubUsername.restore();
                        res.should.have.status(200);
                        res.body.should.be.a('object');
                        res.body.should.have.property('success', false);
                        res.body.should.have.property('msg', 'This email already exists');
                        done();
                    });
            });
        });
        describe('success cases', () => {
            it('should return a response with success property true, msg "User registered" and the insertId as userId', (done) => {
                let registerUserDTO = createRegisterUserDTO();
                let result = {
                    insertId: 1
                }
                let stubUsername = sinon.stub(mockService, "getByUsername").callsFake(() => {
                    return Promise.resolve(null);
                });
                let stubEmail = sinon.stub(mockService, "getByEmail").callsFake(() => {
                    return Promise.resolve(null);
                });
                let stubInsertUserId = sinon.stub(mockService, "insertUser").callsFake(() => {
                    return Promise.resolve(result);
                });
                chai.request(server)
                    .post('/users/register')
                    .send(registerUserDTO)
                    .end((err, res) => {
                        stubEmail.restore();
                        stubUsername.restore();
                        stubInsertUserId.restore();
                        res.should.have.status(200);
                        res.body.should.be.a('object');
                        res.body.should.have.property('success', true);
                        res.body.should.have.property('msg', "User registered");
                        res.body.should.have.property('userId', result.insertId);
                        done();
                    });
            });
        });
    });
});

// it('it should register a user and set the registration date correctly', (done) => {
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
    //                 done()
    //             })
    //         });
    // });
    // it('it should register a user and set job description if a job description was sent', (done) => {
    //     let user = createTestUserObjectWithJobDescription();
    //     chai.request(server)
    //         .post('/users/register')
    //         .send(user)
    //         .end((err, res) => {
    //             UserModel.find({username: user['username']},(error, retrievedUsers) => {
    //                 retrievedUsers[0].job_desc.should.equal(user["job_desc"]);
    //                 done()
    //             })
    //         });
    // });
    // describe('/authenticate user', () => {
    //     it('it should authenticate a user', (done) => {
    //         let userServiceStub = sinon.stub(UserService, <any>"getByUsername", () => {
    //             return Promise.resolve(null);
    //         });

    //         var sandbox = sinon.createSandbox({});

    //         sandbox.stub(UserService, <any>'getByUsername').value(Promise.resolve(null));
    //         let testUser = createTestUser();
    //         let unsalted_pass = testUser.password;
    //         //When adding the testUser in the DB, his/her password is being salted

    //         UserClass.addUser(testUser, (err, storedUser) => {
    //             chai.request(server)
    //                 .post('/users/authenticate')
    //                 .set('Content-Type', 'ServerTestlication/json')
    //                 .send({
    //                     "username": testUser.username,
    //                     "password": unsalted_pass
    //                 })
    //                 .end((err, res) => {
    //                     // res.should.have.status(200);
    //                     res.body.should.be.a('object');
    //                     res.body.should.have.property('success', false);
    //                     // res.body.should.have.property('token'); // <-- TODO test the token?
    //                     sandbox.restore();     
    //                     done();
    //                 });
    //         });
    //     });
    // });
    // describe('/profile user', () => {
    //     it('should get the user\'s profile', (done) => {
    //         let testUser = createTestUser();
    //         let unsalted_pass = testUser.password;
            
    //         //When adding the testUser in the DB, his/her password is being salted

    //         UserClass.addUser(testUser, (err, usr) => {
    //             chai.request(server)
    //                 .post('/users/authenticate')
    //                 .set('Content-Type', 'ServerTestlication/json')
    //                 .send({
    //                     "username": testUser.username,
    //                     "password": unsalted_pass
    //                 })
    //                 .end((err, res) => {
    //                     chai.request(server)
    //                         .get('/users/profile')
    //                         .set('Content-Type', 'ServerTestlication/json')
    //                         .set('Authorization', res.body.token)
    //                         .end((err, res) => {
    //                             res.should.have.status(200);
    //                             res.body.should.be.a('object');
    //                             res.body["user"].should.be.a('object')
    //                             res.body["user"].should.have.property("_id", usr.id);
    //                             res.body["user"].should.have.property("role", usr.role);                                
    //                             res.body["user"].should.have.property("first_name", testUser.first_name);
    //                             res.body["user"].should.have.property("last_name", testUser.last_name);                                
    //                             res.body["user"].should.have.property("email", testUser.email);
    //                             res.body["user"].should.have.property("username", testUser.username);
    //                             res.body["user"].should.have.property("password", testUser.password);
    //                             res.body["user"].should.have.property("job_desc", testUser.job_desc);
    //                             res.body["user"].should.have.property("address", testUser.address);
    //                             res.body["user"].should.have.property("posts").and.deep.equal(testUser.posts);
    //                             res.body["user"].should.have.property("favourites").and.deep.equal(testUser.favourites);
    //                             res.body["user"].should.have.property("friends").and.deep.equal(testUser.friends);
    //                             done();
    //                         });
    //                 });
    //         });
    //     });
    // });