// //During the test the env variable is set to test
process.env.NODE_ENV = 'test';

// let User = require("../../models/users");
import { UserModel, UserClass, IUser }  from "../../models/users";
// let expect = require('chai').expect;
import * as chai from "chai";
let expect = chai.expect;

function createTestUser(): IUser {
        return new UserModel({
            role:'human',
            first_name: "test2 first",
            last_name: "test2 last",
            email: "test2@test.com",
            username: "test2 username",
            password: "pass"
        })
    }

beforeEach((done) => { //Before each test we empty the database
    UserModel.remove({}, (err) => {
        done();
    });
});

describe('Model User GET', () => {
    it('should get user by id', (done) => {
        let user = createTestUser();
        UserClass.addUser(user, (err, storedUser) => {
            UserClass.getUserById(storedUser.id, (err, retrievedUser) => {
                expect(storedUser.id).to.equal(retrievedUser.id);
                expect(storedUser.role).to.equal('human');
                done();
            });
        });
    });

    it('should get user by username', (done) => {
        let user = createTestUser();

        UserClass.addUser(user, (err, storedUser) => {
            UserClass.getUserByUsername(storedUser.username, (err, retrievedUser) => {
                expect(storedUser.id).to.equal(retrievedUser.id);
                done();
            });
        });
    });

    it('should match correct passwords', (done) => {

        let user = createTestUser();
        let unsalted_password = user.password;
        UserClass.addUser(user, (err, storedUser) => {
            UserClass.comparePassword(unsalted_password, user.password, (err, res)=> {
                expect(res).to.be.true;
                done();
            })           
        })
    })
});

describe('Model User Save', () => {
    it('should add a user', (done) => {
        let user = createTestUser();

        UserClass.addUser(user, (err, storedUser) => {
            UserModel.findById(user.id, (err, retrievedUser) => {
                expect(retrievedUser.id).to.equal(storedUser.id);
                expect(retrievedUser).to.be.a('object');
                expect(retrievedUser).to.have.property('role').and.to.equal(user.role);
                expect(retrievedUser).to.have.property('first_name').and.to.equal(user.first_name);
                expect(retrievedUser).to.have.property('last_name').and.to.equal(user.last_name);
                expect(retrievedUser).to.have.property('email').and.to.equal(user.email);
                done();
            })
        })
    });
});