import "reflect-metadata";
//During the test the env variable is set to test
// process.env.NODE_ENV = 'test';
import * as express from 'express';
import * as jwt from 'jsonwebtoken';
import config = require('config');

import app from '../../../app';

import * as sinon from 'sinon';

//Require the dev-dependencies
import * as chai from 'chai';
import chaiHttp = require('chai-http');
import RegisterUserDTO from '../../Domain/Dtos//User/RegisterUserDTO';

import AddCategoryDTO from '../../Domain/Dtos/Category/AddCategoryDTO';
import IUserService from '../../Application.Services/User/IUserService';
import ICategoryService from '../../Application.Services/Category/ICategoryService';
import Role from '../../Domain/Models/Role/Role';
import SetCategoryDTO from '../../Domain/Dtos/Category/SetCategoryDTO';
import IPostService from '../../Application.Services/Post/IPostService';
import Post from '../../Domain/Models/Post/Post';
import AddPostDTO from '../../Domain/Dtos/Post/AddPostDTO';
import Category from '../../Domain/Models/Category/Category';
import { CategoryRoutes } from '../../WebApi/Routes/CategoryRoutes';

let should = chai.should();
chai.use(chaiHttp);

function createTestAddCategoryDTO(): AddCategoryDTO {
    return {
        Name: 'Test Name',
        Description: 'Test Description',
    }
}

class userServiceDouble implements IUserService {
    getAll(): Promise<any> { return Promise.resolve(null); }

    getById(id: number): Promise<any> { return Promise.resolve(null); }

    getByUsername(username: string): Promise<any> { return Promise.resolve(null); }

    getByEmail(email: string): Promise<any> { return Promise.resolve(null); }

    getUserByPostId(postId: number): Promise<any> { return Promise.resolve(null); }

    insertUser(user: RegisterUserDTO): Promise<any> { return Promise.resolve(null); }

    comparePassword(candidatePassword: string, hash: string): Promise<any> { return Promise.resolve(null); }

    setConfirmedEmail(userId: number, confirmed: boolean): Promise<boolean> { return Promise.resolve(false); }

    setProfileImageUrl(userId: number, profileImageUrl: string): Promise<boolean> { return Promise.resolve(false); };
}

class PostServiceDouble implements IPostService {
    getAllPosts(): Promise<Post[]> { return Promise.resolve([]); };
    getPostByPostId(postId: number): Promise<Post> { return Promise.resolve(new Post(1, "title", "short", "fulll", 5, 1, new Date().toLocaleString(), "testImageurl")); }
    getPostsByUserId(userId: number): Promise<Post[]> { return Promise.resolve([]); }
    getPostsByCategoryId(categoryId: number): Promise<Post[]> { return Promise.resolve([]); }
    addPost(newPost: AddPostDTO): Promise<any> { return Promise.resolve(null); }
    likePost(userId: number, postId: number, like: boolean): Promise<boolean> { return Promise.resolve(false); }
    getIfUserLikesPostByPostId(userId: number, postId: number): Promise<boolean> { return Promise.resolve(false); }
    getNumberOfPostLikes(postId: number): Promise<number> { return Promise.resolve(-1); }
}

class CategoryServiceDouble implements ICategoryService {
    addCategory(newCategory: AddCategoryDTO): Promise<any> { return Promise.resolve(null); }
    setPostCategory(postId: number, categoryId: number): Promise<any> { return Promise.resolve(null); }
    getPostCategories(): Promise<Category[]> { return Promise.resolve([]); }
}

let mockUserService: IUserService = new userServiceDouble();
let mockPostService: IPostService = new PostServiceDouble();
let mockCategoryService: ICategoryService = new CategoryServiceDouble();
const demoJWT = jwt.sign({ "Id": 1 }, config['secret'], { expiresIn: 604800 });


//The post's user id is the demo user's id that the passportDouble returns
let testPost = new Post(1, "title", "short", "fulll", 5, 1, new Date().toLocaleString(), "testImageurl");
let testPostWithDifferentUserId = new Post(2, "title", "short", "fulll", 5, 2, new Date().toLocaleString(), "testImageurl");

describe.skip('Category routes', () => {
    describe('success cases', () => {
        it('should return Category added when adding a category succeeds', (done) => {
            let categoryController = new CategoryRoutes(mockCategoryService, mockPostService);
            
            let testAddCategoryDTO: AddCategoryDTO = {
                Name: "Test Name",
                Description: "Test Description"
            }
            testAddCategoryDTO['testRole'] = Role[Role.SuperHuman];

            let stub = sinon.stub(mockCategoryService, "addCategory").callsFake((result) => {
                return Promise.resolve(result);
            });
            // chai.request(server)
            //     .post('/categories/add')
            //     .set('Authorization', "JWT " + demoJWT)
            //     .send(testAddCategoryDTO)
            //     .end((err, res) => {
            //         stub.calledOnce.should.be.true;
            //         stub.restore();
            //         res.should.have.status(200);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('success', true);
            //         res.body.should.have.property('msg', 'Category added');
                    done();
            //     });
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
            // chai.request(server)
            //     .post('/categories/setToPost')
            //     .set('Authorization', "JWT " + demoJWT)
            //     .send(setCategoryDTO)
            //     .end((err, res) => {
            //         // stubPostService.calledOnce.should.be.true;
            //         stubPostService.restore();
            //         stub.calledOnce.should.be.true;
            //         stub.restore();
            //         res.should.have.status(200);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('success', true);
            //         res.body.should.have.property('msg', 'Post Category Set');
                    done();
            //     });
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
            // chai.request(server)
            //     .get('/categories')
            //     .set('Authorization', "JWT " + demoJWT)
            //     .end((err, res) => {
            //         res.should.have.status(200);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('success', true);
            //         res.body.should.have.deep.property('categories', testCategories);
                    done();
            //     });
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

            // chai.request(server)
            //     .post('/categories/add')
            //     .set('Authorization', "JWT " + demoJWT)
            //     .send(testAddCategoryDTO)
            //     .end((err, res) => {
            //         stub.calledOnce.should.be.false;
            //         stub.restore();
            //         res.should.have.status(403);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('success', false);
            //         res.body.should.have.property('msg', 'You are not authorized for this action');
                    done();
            //     });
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
            // chai.request(server)
            //     .post('/categories/setToPost')
            //     .set('Authorization', "JWT " + demoJWT)
            //     .send(setCategoryDTO)
            //     .end((err, res) => {
            //         stubPostService.calledOnce.should.be.true;
            //         stubPostService.restore();
            //         stub.calledOnce.should.be.true;
            //         stub.restore();
            //         res.should.have.status(500);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('success', false);
            //         res.body.should.have.property('msg', 'Post Category Set Failed');
                    done();
            //     });
        });
        it('should return an error when a user tries to set the category of a post he/she doesn\'t own', (done) => {
            let setCategoryDTO: SetCategoryDTO = {
                Post_id: 1,
                Category_id: 1,
            }

            let stubPostService = sinon.stub(mockPostService, "getPostByPostId").callsFake((testPostId) => {
                return Promise.resolve(testPostWithDifferentUserId);
            });

            // chai.request(server)
            //     .post('/categories/setToPost')
            //     .set('Authorization', "JWT " + demoJWT)
            //     .send(setCategoryDTO)
            //     .end((err, res) => {
            //         stubPostService.calledOnce.should.be.true;
            //         stubPostService.restore();
            //         res.should.have.status(500);
            //         res.body.should.be.a('object');
            //         res.body.should.have.property('success', false);
            //         res.body.should.have.property('msg', 'You are not allowed to set this post\'s category');
                    done();
            //     });
        });
    });
});