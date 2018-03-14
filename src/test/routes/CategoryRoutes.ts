//During the test the env variable is set to test
// process.env.NODE_ENV = 'test';
import * as express from 'express';
import * as jwt from 'jsonwebtoken';
import config = require('config');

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
import AddCategoryDTO from '../../models/dto/AddCategoryDTO';
import IUserService from '../../interfaces/IUserService';
import ICategoryService from '../../interfaces/ICategoryService';
import Role from '../../models/domain/Role';
import SetCategoryDTO from '../../models/dto/SetCategoryDTO';

let should = chai.should();
chai.use(chaiHttp);

function createTestAddCategoryDTO(): AddCategoryDTO {
    return {
        Name: 'Test Name',
        Description: 'Test Description',
    }
}

class userServiceDouble implements IUserService {
    getAll(): Promise<any> {
        return null;
    }

    getById(id: number): Promise<any> { return null; }

    getByUsername(username: string): Promise<any> { return null; }

    getByEmail(email: string): Promise<any> { return null; }

    insertUser(user: RegisterUserDTO): Promise<any> { return null; }

    comparePassword(candidatePassword: string, hash: string): Promise<any> { return null; }

    setProfileImageUrl(userId: number, profileImageUrl: string): Promise<boolean> { return null };
}

class categoryServiceDouble implements ICategoryService {
    addCategory(newCategory: AddCategoryDTO): Promise<any> { return null; }
    setPostCategory(postId: number, categoryId: number): Promise<any> { return null; }
}

let serverTest: ServerTest;
let server: express.Application
let mockUserService: IUserService = new userServiceDouble();
let mockCategoryService: ICategoryService = new categoryServiceDouble();
const demoJWT = jwt.sign({ "Id": 1 }, config.secret, { expiresIn: 604800 });

describe('Category routes', () => {

    beforeEach(() => {
        serverTest = new ServerTest(mockUserService, null, mockCategoryService);
        server = serverTest.app;
    });

    afterEach(() => {
        serverTest.closeServer();
    });

    describe('success cases', () => {
        it('should return Category added when adding a category succeeds', (done) => {
            let testAddCategoryDTO: AddCategoryDTO = {
                Name: "Test Name",
                Description: "Test Description"
            }
            testAddCategoryDTO['testRole'] = Role[Role.SuperHuman];

            let stub = sinon.stub(mockCategoryService, "addCategory").callsFake((result) => {
                return Promise.resolve(result);
            });
            chai.request(server)
                .post('/categories/add')
                .set('Authorization', "JWT " + demoJWT)
                .send(testAddCategoryDTO)
                .end((err, res) => {
                    stub.calledOnce.should.be.true;
                    stub.restore();
                    res.should.have.status(200);
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', true);
                    res.body.should.have.property('msg', 'Category added');
                    done();
                });
        });
        it('should return Category set when setting a category succeeds', (done) => {
            let setCategoryDTO: SetCategoryDTO = {
                Post_id: 1,
                Category_id: 1,
            }
            
            let stub = sinon.stub(mockCategoryService, "setPostCategory").callsFake((result) => {
                return Promise.resolve(result);
            });
            chai.request(server)
                .post('/categories/setToPost')
                .set('Authorization', "JWT " + demoJWT)
                .send(setCategoryDTO)
                .end((err, res) => {
                    stub.calledOnce.should.be.true;
                    stub.restore();
                    res.should.have.status(200);
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', true);
                    res.body.should.have.property('msg', 'Post Category Set');
                    done();
                });
        });
    });
    describe('error cases', () => {
        it('should return an error when a user that has the role Human tries to add a category', (done) => {
            let testAddCategoryDTO: AddCategoryDTO = {
                Name: "Test Name",
                Description: "Test Description",
            }
            testAddCategoryDTO['testRole'] = Role[Role.Human];
            let stub = sinon.stub(mockCategoryService, "addCategory").callsFake((result) => {
                return Promise.resolve(result);
            });
            chai.request(server)
                .post('/categories/add')
                .set('Authorization', "JWT " + demoJWT)
                .send(testAddCategoryDTO)
                .end((err, res) => {
                    stub.calledOnce.should.be.false;
                    stub.restore();
                    res.should.have.status(403);
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', false);
                    res.body.should.have.property('msg', 'You are not authorized for this action');
                    done();
                });
        });
    });

});