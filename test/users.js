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
            "name": "test",
            "email": "test@test.com",
            "username": "test username",
            "password": "test pass"    
        }
        chai.request(server)
            .post('/users/register')
            .send(user)
            .end((err, res) => {
                res.should.have.status(200);
                res.body.should.be.a('object')
                res.body.should.have.property('success', true)
                res.body.should.have.property('msg','User registered')
              done();
            });
      });
  });
});