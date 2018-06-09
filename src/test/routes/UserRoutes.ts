//During the test the env variable is set to test
// process.env.NODE_ENV = 'test';
import * as express from 'express';
import * as jwt from 'jsonwebtoken';
import config = require('config');
import * as fs from 'fs';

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
import User from '../../models/domain/User';
import UserService from '../../services/UserService';
import IUserService from '../../interfaces/IUserService';
import Role from '../../models/domain/Role';

let should = chai.should();
chai.use(chaiHttp);

function createTestUser(): User {
    
    return new User(
        1,
        Role.Human,
        "first_name",
        "last_name",
        "test@test.com",
        "test username",
        "test pass",
        "test job_desc",
        "test address",
        111111111,
        "http://www.someurl.com",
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


class userServiceDouble implements IUserService {
    getAll(): Promise<any> {
        return null;
    }

    getById(id: number): Promise<any> { return null; }

    getByUsername(username: string): Promise<any> { return null; }

    getByEmail(email: string): Promise<any> { return null; }

    getUserByPostId(postId: number): Promise<any> { return null; }

    insertUser(user: RegisterUserDTO): Promise<any> { return null; }

    comparePassword(candidatePassword: string, hash: string): Promise<any> { return null; }

    setProfileImageUrl(userId: number, profileImageUrl: string): Promise<boolean> { return null };
}

let serverTest: ServerTest;
let server: express.Application
let mockUserService: IUserService = new userServiceDouble();
const demoJWT = jwt.sign({"Id": 1}, config['secret'], { expiresIn: 604800 });

describe('Users routes', () => {
    
    beforeEach(() => {
        serverTest = new ServerTest(mockUserService);
        server = serverTest.app;
    });

    afterEach(() => {
        serverTest.closeServer();
    });

    describe('/byPostId route', () => {
        it('should return a response with success property true and user property with the user object', (done) => {

            let postId = 1;
            let user = createTestUser();
            
            let stubUserByPost = sinon.stub(mockUserService, "getUserByPostId").callsFake(() => {
                return Promise.resolve(user);
            });

            chai.request(server)
                .get('/users/byPostId/'+ postId)
                .end((err, res) => {
                    stubUserByPost.restore();
                    res.should.have.status(200);
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', true);
                    res.body.user.should.deep.equal(User.toProfileResponse(user));
                    done();
                });
        });
    })

    describe('/register route', () => {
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
                let stub = sinon.stub(mockUserService, "getByUsername").callsFake((user) => {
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
                let stubUsername = sinon.stub(mockUserService, "getByUsername").callsFake((user) => {
                    return Promise.resolve(null);
                });
                let stubEmail = sinon.stub(mockUserService, "getByEmail").callsFake((user) => {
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
            it('should return a response with success property true and msg "User registered" and the insertId as userId', (done) => {
                let registerUserDTO = createRegisterUserDTO();
                let result = {
                    insertId: 1
                }
                let stubUsername = sinon.stub(mockUserService, "getByUsername").callsFake(() => {
                    return Promise.resolve(null);
                });
                let stubEmail = sinon.stub(mockUserService, "getByEmail").callsFake(() => {
                    return Promise.resolve(null);
                });
                let stubInsertUserId = sinon.stub(mockUserService, "insertUser").callsFake(() => {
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
    
    describe('/uploadProfileImageUrl route', () => {
        describe('success cases', () => {
            it('should set the user\'s profile image url succesfully', (done) => {
                let profileImageUrl = "http://www.someurl.com";
                let user = createTestUser();
                let stubSetProfileImageUrl = sinon.stub(mockUserService, "setProfileImageUrl").callsFake(() => {
                    return Promise.resolve(true);
                });
                chai.request(server)
                    .post('/users/uploadProfileImageUrl')
                    .set('Authorization', "JWT " + demoJWT)
                    .send({profileImageUrl: profileImageUrl})
                    .end((err, res) => {
                        stubSetProfileImageUrl.restore();
                        res.should.have.status(200);
                        res.body.should.be.a('object');
                        res.body.should.have.property('success', true);
                        res.body.should.have.property('msg', 'Profile Image Url added succesfully');
                        done();
                    });
            });
        });
        describe('error cases', () => {
            it('should return an error if the user\'s profile image url is not set', (done) => {
                let profileImageUrl = "http://www.someurl.com";
                let user = createTestUser();
                let stubSetProfileImageUrl = sinon.stub(mockUserService, "setProfileImageUrl").callsFake(() => {
                    return Promise.reject(new Error('An error has occured'));
                });
                chai.request(server)
                    .post('/users/uploadProfileImageUrl')
                    .set('Authorization', "JWT " + demoJWT)
                    .send({profileImageUrl: profileImageUrl})
                    .end((err, res) => {
                        stubSetProfileImageUrl.restore();
                        res.should.have.status(200);
                        res.body.should.be.a('object');
                        res.body.should.have.property('errorMessage', 'An error has occured');
                        res.body.should.have.property('errorStackTrace');
                        done();
                    });
            });
        });
    });

    describe('/uploadImage route', () => {
        describe('success cases', () => {
            it('should upload the user\'s profile image succesfully and set the path to the db', (done) => {
                let user = createTestUser();
                let stubSetProfileImage = sinon.stub(mockUserService, "setProfileImageUrl").callsFake(() => {
                    return Promise.resolve(true);
                });
                chai.request(server)
                    .post('/users/uploadImage')
                    .set('Authorization', "JWT " + demoJWT)
                    .attach('userFile',  fs.readFileSync('./uploads/profile.jpg'), 'profile.jpg')
                    .end((err, res) => {
                        stubSetProfileImage.restore();
                        res.should.have.status(200);
                        res.body.should.be.a('object');
                        res.body.should.have.property('success', true);
                        res.body.should.have.property('msg', 'Profile Image added succesfully');
                        done();
                    });
            });
        });
        describe('error cases', () => {
            it('should return an error if the user\'s image url uploads and fails to store the path to the db', (done) => {
                let user = createTestUser();
                let stubSetProfileImage = sinon.stub(mockUserService, "setProfileImageUrl").callsFake(() => {
                    return Promise.reject(new Error('An error has occured'));
                });
                chai.request(server)
                .post('/users/uploadImage')
                .set('Authorization', "JWT " + demoJWT)
                .attach('userFile',  fs.readFileSync('./uploads/profile.jpg'), 'profile.jpg')
                .end((err, res) => {
                    stubSetProfileImage.restore();
                    res.should.have.status(200);
                    res.body.should.be.a('object');
                    res.body.should.have.property('errorMessage', 'An error has occured');
                    res.body.should.have.property('errorStackTrace');
                    done();
                });
            });
        });
    });
    
});

describe('/authenticate user route', () => {
    describe('error cases', () => {
        it("it should return a response with success property false and msg User doesn't exist if the username is wrong", (done) => {
            let testCredentials = {
                username: 'test username',
                password: 'test password'
            };

            let stubUsername = sinon.stub(mockUserService, "getByUsername").callsFake(() => {
                return Promise.resolve(null);
            });

            chai.request(server)
                .post('/users/authenticate')
                .set('Content-Type', 'Application/json')
                .send({
                    "username": testCredentials.username,
                    "password": testCredentials.password
                })
                .end((err, res) => {
                    stubUsername.calledWith(testCredentials.username).should.be.true;
                    stubUsername.restore();
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', false);
                    res.body.should.have.property("msg","User doesn't exist");
                    done();
                });
        });
        it("it should return a response with success property false and msg Wrong Credentials if the password is wrong  and email is confirmed", (done) => {
            let testCredentials = {
                username: 'test username',
                password: 'test password'
            };

            let testuser: User = createTestUser();
            testuser.confirmed = true;
            testuser.password = "storedHash"
            let stubUsername = sinon.stub(mockUserService, "getByUsername").callsFake(() => {
                return Promise.resolve(testuser);
            });

            let stubComparePassword = sinon.stub(mockUserService, "comparePassword").callsFake(() => Promise.resolve(false));
            

            chai.request(server)
                .post('/users/authenticate')
                .set('Content-Type', 'Application/json')
                .send({
                    "username": testCredentials.username,
                    "password": testCredentials.password
                })
                .end((err, res) => {
                    stubComparePassword.calledWith(testCredentials.password,testuser.password).should.be.true;
                    stubUsername.restore();
                    stubComparePassword.restore();
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', false);
                    res.body.should.have.property("msg","Wrong Credentials");
                    done();
                });
        });
        it("should return a response with success property false and msg please confirm your email if the user hasn't confirmed his email", (done) => {
            let testCredentials = {
                username: 'test username',
                password: 'test password'
            };

            let testuser: User = createTestUser();
            testuser.password = "storedHash"
            let stubUsername = sinon.stub(mockUserService, "getByUsername").callsFake(() => {
                return Promise.resolve(testuser);
            });

            chai.request(server)
                .post('/users/authenticate')
                .set('Content-Type', 'Application/json')
                .send({
                    "username": testCredentials.username,
                    "password": testCredentials.password
                })
                .end((err, res) => {
                    stubUsername.restore();
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', false);
                    res.body.should.have.property("msg","Please confirm your email");
                    done();
                });
        });
    });
    describe('success cases', () => {
        it("it should return a response with success property true and a token property with the token", (done) => {
            let testCredentials = {
                username: 'test username',
                password: 'test password'
            };
    
            let testUser = createTestUser();
            testUser.confirmed = true;
            let stubUsername = sinon.stub(mockUserService, "getByUsername").callsFake(() => {
                return Promise.resolve(testUser);
            });
    
            let stubComparePassword = sinon.stub(mockUserService, "comparePassword").callsFake(() => Promise.resolve(true));
    
            chai.request(server)
                .post('/users/authenticate')
                .set('Content-Type', 'Application/json')
                .send({
                    "username": testCredentials.username,
                    "password": testCredentials.password
                })
                .end((err, res) => {
                    stubUsername.calledWith(testCredentials.username).should.be.true;
                    stubUsername.restore();
                    stubComparePassword.restore()
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', true);
                    res.body.should.have.property("token");
                    done();
                });
        });
    });
});

describe('/profile user route', () => {
    it("it should return a response with success property false and msg User doesn't exist if the username is wrong", (done) => {
        chai.request(server)
            .get('/users/profile')
            .set('Authorization', "JWT " + demoJWT)
            .end((err, res) => {
                res.body.user.should.be.a('object');
                res.status.should.equal(200);
                res.body.user.should.have.property('id', 1)
                done();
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