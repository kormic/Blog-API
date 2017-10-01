//During the test the env variable is set to test
import { Role } from '../../shared/Role';
process.env.NODE_ENV = 'test';

import * as mongoose from 'mongoose';
import { UserModel, UserClass, IUser } from "../../models/users";

//Require the dev-dependencies
import * as chai from 'chai';
import chaiHttp = require('chai-http');

// let server = require('../../../app');
import App = require('../../../app');
let should = chai.should();

let server = App.default.app;

chai.use(chaiHttp);

function createTestUser(): IUser {
    return new UserModel({
        role: Role.Human,
        first_name: "test2",
        last_name: "test2 last",
        email: "test2@test.com",
        username: "test2 username",
        password: "pass"
    })
}

function createTestUserObject(): Object {
    let testUser = {
        role: Role.Human,
        "first_name": "test1",
        "last_name": "test1 last",
        "email": "test1@test.com",
        "username": "test1 username",
        "password": "test1 pass"
    };
    return testUser;
}

describe('Users routes', () => {
    beforeEach((done) => { //Before each test we empty the database
        UserModel.remove({}, (err) => {
            done();
        });
    });
    describe('/register user', () => {
        it('it should register a user', (done) => {
            let user = createTestUserObject();
            chai.request(server)
                .post('/users/register')
                .send(user)
                .end((err, res) => {
                    res.should.have.status(200);
                    res.body.should.be.a('object')
                    res.body.should.have.property('success', true)
                    res.body.should.have.property('msg', 'User registered')
                    done();
                });
        });
    });
    describe('/authenticate user', () => {
        it('it should authenticate a user', (done) => {

            let testUser = createTestUser();
            let unsalted_pass = testUser.password;

            //When adding the testUser in the DB, his/her password is being salted

            UserClass.addUser(testUser, (err, storedUser) => {
                chai.request(server)
                    .post('/users/authenticate')
                    .set('Content-Type', 'application/json')
                    .send({
                        "username": testUser.username,
                        "password": unsalted_pass
                    })
                    .end((err, res) => {
                        res.should.have.status(200);
                        res.body.should.be.a('object');
                        res.body.should.have.property('success', true);
                        res.body.should.have.property('token'); // <-- TODO test the token?
                        res.body["user"].should.be.a('object')
                        res.body["user"].should.have.property("id", testUser.id);
                        res.body["user"].should.have.property("username", testUser.username);
                        res.body["user"].should.have.property("email", testUser.email);
                        done();
                    });
            });
        });
    });
    describe('/profile user', () => {
        it('should get the user\'s profile', (done) => {

            let testUser = createTestUser();
            let unsalted_pass = testUser.password;
            
            //When adding the testUser in the DB, his/her password is being salted

            UserClass.addUser(testUser, (err, usr) => {
                chai.request(server)
                    .post('/users/authenticate')
                    .set('Content-Type', 'application/json')
                    .send({
                        "username": testUser.username,
                        "password": unsalted_pass
                    })
                    .end((err, res) => {
                        chai.request(server)
                            .get('/users/profile')
                            .set('Content-Type', 'application/json')
                            .set('Authorization', res.body.token)
                            .end((err, res) => {
                                res.should.have.status(200);
                                res.body.should.be.a('object');
                                res.body["user"].should.be.a('object')
                                res.body["user"].should.have.property("_id", usr.id);
                                res.body["user"].should.have.property("first_name", testUser.first_name);
                                res.body["user"].should.have.property("email", testUser.email);
                                res.body["user"].should.have.property("username", testUser.username);
                                res.body["user"].should.have.property("password", testUser.password);
                                done();
                            });
                    });
            });
        });
    });
});