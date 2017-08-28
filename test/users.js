//During the test the env variable is set to test
process.env.NODE_ENV = 'test';

let mongoose = require("mongoose");
let User = require("../models/users");

//Require the dev-dependencies
let chai = require('chai');
let chaiHttp = require('chai-http');
let server = require('../app');
let should = chai.should();

chai.use(chaiHttp);

describe('Users routes', () => {
    beforeEach((done) => { //Before each test we empty the database
        User.remove({}, (err) => {
            done();
        });
    });
    describe('/register user', () => {
        it('it should register a user', (done) => {
            let user = {
                "name": "test1",
                "email": "test1@test.com",
                "username": "test1 username",
                "password": "test1 pass"
            }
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

            let testUser = new User({
                name: "test2",
                email: "test2@test.com",
                username: "test2 username",
                password: "pass"
            })

            User.addUser(testUser, (err, usr) => {
                chai.request(server)
                    .post('/users/authenticate')
                    .set('Content-Type', 'application/json')
                    .send({
                        "username": "test2 username",
                        "password": "pass"
                    })
                    .end((err, res) => {
                        res.should.have.status(200);
                        res.body.should.be.a('object');
                        res.body.should.have.property('success', true);
                        res.body.should.have.property('token'); // <-- TODO test the token?
                        res.body["user"].should.be.a('object')
                        res.body["user"].should.have.property("id", usr.id);
                        res.body["user"].should.have.property("name", "test2");
                        res.body["user"].should.have.property("email", "test2@test.com");
                        res.body["user"].should.have.property("username", "test2 username");
                        done();
                    });
            });
        });
    });
    describe('/profile user', () => {
        it('it get the user\'s profile', (done) => {

            let testUser = new User({
                name: "test2",
                email: "test2@test.com",
                username: "test2 username",
                password: "pass"
            })

            User.addUser(testUser, (err, usr) => {
                chai.request(server)
                    .post('/users/authenticate')
                    .set('Content-Type', 'application/json')
                    .send({
                        "username": "test2 username",
                        "password": "pass"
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
                                res.body["user"].should.have.property("name", "test2");
                                res.body["user"].should.have.property("email", "test2@test.com");
                                res.body["user"].should.have.property("username", "test2 username");
                                res.body["user"].should.have.property("password", usr.password);
                                done();
                            });
                    });
            });
        });
    });
});