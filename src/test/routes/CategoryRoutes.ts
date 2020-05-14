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
import IPostService from '../../interfaces/IPostService';
import Post from '../../models/domain/Post';
import AddPostDTO from '../../models/dto/AddPostDTO';
import Category from '../../models/domain/Category';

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

    getUserByPostId(postId: number): Promise<any> { return null; }

    insertUser(user: RegisterUserDTO): Promise<any> { return null; }

    comparePassword(candidatePassword: string, hash: string): Promise<any> { return null; }

    setConfirmedEmail(userId: number, confirmed: boolean): Promise<boolean> { return null; }

    setProfileImageUrl(userId: number, profileImageUrl: string): Promise<boolean> { return null };
}

class postServiceDouble implements IPostService {
    getAllPosts(): Promise<Post[]> { return null };
    getPostByPostId(postId: number): Promise<Post> { return null }
    getPostsByUserId(userId: number): Promise<Post[]> { return null }
    getPostsByCategoryId(categoryId: number): Promise<Post[]> { return null }
    addPost(newPost: AddPostDTO): Promise<any> { return null }
    likePost(userId: number, postId: number, like: boolean): Promise<boolean> { return null }
    getIfUserLikesPostByPostId(userId: number, postId: number): Promise<boolean> { return null }
    getNumberOfPostLikes(postId: number): Promise<number> { return null; }
}

class categoryServiceDouble implements ICategoryService {
    addCategory(newCategory: AddCategoryDTO): Promise<any> { return null; }
    setPostCategory(postId: number, categoryId: number): Promise<any> { return null; }
    getPostCategories(): Promise<Category[]> { return null; }
}

let serverTest: ServerTest;
let server: express.Application
let mockUserService: IUserService = new userServiceDouble();
let mockPostService: IPostService = new postServiceDouble();
let mockCategoryService: ICategoryService = new categoryServiceDouble();
const demoJWT = jwt.sign({ "Id": 1 }, config.secret, { expiresIn: 604800 });


//The post's user id is the demo user's id that the passportDouble returns
let testPost = new Post(1, "title", "short", "fulll", 5, 1, new Date().toLocaleString(), "testImageurl");
let testPostWithDifferentUserId = new Post(2, "title", "short", "fulll", 5, 2, new Date().toLocaleString(), "testImageurl");

describe('Category routes', () => {

    beforeEach(() => {
        serverTest = new ServerTest(mockUserService, mockPostService, mockCategoryService);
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

            let stubPostService = sinon.stub(mockPostService, "getPostByPostId").callsFake((testPostId) => {
                return Promise.resolve(testPost);
            });

            let stub = sinon.stub(mockCategoryService, "setPostCategory").callsFake((result) => {
                return Promise.resolve(result);
            });
            chai.request(server)
                .post('/categories/setToPost')
                .set('Authorization', "JWT " + demoJWT)
                .send(setCategoryDTO)
                .end((err, res) => {
                    // stubPostService.calledOnce.should.be.true;
                    stubPostService.restore();
                    stub.calledOnce.should.be.true;
                    stub.restore();
                    res.should.have.status(200);
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', true);
                    res.body.should.have.property('msg', 'Post Category Set');
                    done();
                });
        });
        it('should return all categories when calling the categories endpoint', (done) => {

            let testCategories = [
                new Category(1, "1", "1111"),
                new Category(2, "2", "2222"),
                new Category(3, "3", "3333")
            ]

            let stub = sinon.stub(mockCategoryService, "getPostCategories").callsFake(() => {
                return Promise.resolve(testCategories);
            });
            chai.request(server)
                .get('/categories')
                .set('Authorization', "JWT " + demoJWT)
                .end((err, res) => {
                    res.should.have.status(200);
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', true);
                    res.body.should.have.deep.property('categories', testCategories);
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
        it('should return an error when a user tries to set the category of a post and the service fails to set it', (done) => {
            let setCategoryDTO: SetCategoryDTO = {
                Post_id: 1,
                Category_id: 1,
            }

            let stubPostService = sinon.stub(mockPostService, "getPostByPostId").callsFake((testPostId) => {
                return Promise.resolve(testPost);
            });

            let stub = sinon.stub(mockCategoryService, "setPostCategory").callsFake((result) => {
                return Promise.reject(result);
            });
            chai.request(server)
                .post('/categories/setToPost')
                .set('Authorization', "JWT " + demoJWT)
                .send(setCategoryDTO)
                .end((err, res) => {
                    stubPostService.calledOnce.should.be.true;
                    stubPostService.restore();
                    stub.calledOnce.should.be.true;
                    stub.restore();
                    res.should.have.status(500);
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', false);
                    res.body.should.have.property('msg', 'Post Category Set Failed');
                    done();
                });
        });
        it('should return an error when a user tries to set the category of a post he/she doesn\'t own', (done) => {
            let setCategoryDTO: SetCategoryDTO = {
                Post_id: 1,
                Category_id: 1,
            }

            let stubPostService = sinon.stub(mockPostService, "getPostByPostId").callsFake((testPostId) => {
                return Promise.resolve(testPostWithDifferentUserId);
            });

            chai.request(server)
                .post('/categories/setToPost')
                .set('Authorization', "JWT " + demoJWT)
                .send(setCategoryDTO)
                .end((err, res) => {
                    stubPostService.calledOnce.should.be.true;
                    stubPostService.restore();
                    res.should.have.status(500);
                    res.body.should.be.a('object');
                    res.body.should.have.property('success', false);
                    res.body.should.have.property('msg', 'You are not allowed to set this post\'s category');
                    done();
                });
        });
    });

});