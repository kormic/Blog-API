import * as express from 'express';
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { Container, injectable } from "inversify";
import TYPES from "../../Helpers/DI/Types";

import * as CategoryHandlers from '../../WebApi/Controllers/CategoryController';
import { CategoryRoute } from '../../WebApi/Routes/CategoryRoutes';

import ICategoryService from '../../Application.Services/Category/ICategoryService';
import IPostService from '../../Application.Services/Post/IPostService';

import Category from '../../Domain/Models/Category/Category';
import AddCategoryDTO from "../../Domain/Dtos/Category/AddCategoryDTO";
import Post from "../../Domain/Models/Post/Post";
import AddPostDTO from "../../Domain/Dtos/Post/AddPostDTO";


@injectable()
class PostServiceMOCK implements IPostService {
    getAllPosts(): Promise<Post[]> {
        throw new Error("Method not implemented.");
    }        
    getPostByPostId(postId: number): Promise<Post> {
        throw new Error("Method not implemented.");
    }
    getPostsByUserId(userId: number): Promise<Post[]> {
        throw new Error("Method not implemented.");
    }
    getPostsByCategoryId(categoryId: number, offset?: number, limit?: number): Promise<Post[]> {
        throw new Error("Method not implemented.");
    }
    addPost(newPost: AddPostDTO): Promise<any> {
        throw new Error("Method not implemented.");
    }
    likePost(userId: number, postId: number, like: boolean): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    getIfUserLikesPostByPostId(userId: number, postId: number): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    getNumberOfPostLikes(postId: number): Promise<number> {
        throw new Error("Method not implemented.");
    }
}

@injectable()
class CategoryServiceMOCK implements ICategoryService {
    addCategory(newCategory: AddCategoryDTO): Promise<any> {
        throw new Error("Method not implemented.");
    }        
    setPostCategory(postId: number, categoryId: number): Promise<any> {
        throw new Error("Method not implemented.");
    }
    getPostCategories(): Promise<Category[]> {
        throw new Error("Method not implemented.");
    }
}

describe('Category routes', () => {
    let categoryService: ICategoryService;
    let postService: IPostService;
    let categoryRoute: CategoryRoute;
    let container: Container;
    let request: express.Request;
    let response: express.Response;


    beforeEach((done) => {
        response = {
            send: (body?: any) => {},
            json: (body?: any) => {},
            redirect: (body?: any) => {},
            status: (body?: any) => {}
        } as express.Response;
        request = {
            get: (name: string) => {},
            params: {}
        } as express.Request;
        container = new Container();
        container.bind<ICategoryService>(TYPES.ICategoryService).to(CategoryServiceMOCK);
        container.bind<IPostService>(TYPES.IPostService).to(PostServiceMOCK);
        categoryService = container.get(TYPES.ICategoryService);
        postService = container.get(TYPES.IPostService);
        categoryRoute = new CategoryRoute(categoryService, postService);
        done();
    });

    describe('success cases', () => {
        it('should return a response with success property true and msg "Category added", when adding a category succeeds', async() => {
            const stubHandler = sinon.stub(CategoryHandlers, "handleAddCategory").callsFake(() => {
                return Promise.resolve({ success: true, msg: "Category Added" });
            })
            const spySend = sinon.spy(response, "send");
            const execute = await categoryRoute.addCategory(request, response);

            stubHandler.restore();
            expect(stubHandler.calledOnceWith(request, response, categoryService)).to.be.true;
            expect(spySend.calledOnceWith({ success: true, msg: "Category Added" })).to.be.true;
        });
        it('should return a response with success property true and msg "Category set", when setting a category succeeds', async() => {
            const stubHandler = sinon.stub(CategoryHandlers, "handleSetPostCategory").callsFake(() => {
                return Promise.resolve({ success: true, msg: "Category set" });
            })
            const spySend = sinon.spy(response, "send");
            const execute = await categoryRoute.setCategoryToPost(request, response);

            stubHandler.restore();
            expect(stubHandler.calledOnceWith(request, response, categoryService)).to.be.true;
            expect(spySend.calledOnceWith({ success: true, msg: "Category set" })).to.be.true;
        });
        it('should return a response with success property true and a categories property with all categories', async() => {
            let testCategories = [
                new Category(1, "1", "1111"),
                new Category(2, "2", "2222"),
                new Category(3, "3", "3333")
            ];
            const stubHandler = sinon.stub(CategoryHandlers, "handleGetPostCategories").callsFake(() => {
                return Promise.resolve({ success: true, categories: testCategories });
            });
            const spySend = sinon.spy(response, "send");
            const execute = await categoryRoute.getPostCategories(request, response);

            stubHandler.restore();
            expect(stubHandler.calledOnceWith(request, response, categoryService)).to.be.true;
            expect(spySend.calledOnceWith({ success: true, categories: testCategories })).to.be.true;
        });
    });
    describe('error cases', () => {
        it('should return a response with a success property false and msg "You are not authorized for this action", when a user that has the role Human tries to add a category', async() => {
            const stubHandler = sinon.stub(CategoryHandlers, "handleSetPostCategory").callsFake(() => {
                return Promise.resolve({ success: false, msg: "You are not authorized for this action" });
            })
            const spySend = sinon.spy(response, "send");
            const execute = await categoryRoute.setCategoryToPost(request, response);

            stubHandler.restore();
            expect(stubHandler.calledOnceWith(request, response, categoryService)).to.be.true;
            expect(spySend.calledOnceWith({ success: false, msg: "You are not authorized for this action" })).to.be.true;
        });
        it('should return a resopnse with an errorMessage property and the errorStackTrace, when a user tries to set the category of a post and the service fails to set it', async() => {
            const stubHandler = sinon.stub(CategoryHandlers, "handleSetPostCategory").throws({ message: "ErrorMessage", stack: "ErrorStackTrace" });
            const spySend = sinon.spy(response, "send");
            const execute = await categoryRoute.setCategoryToPost(request, response);

            stubHandler.restore();
            expect(stubHandler.calledOnceWith(request, response, categoryService, postService)).to.be.true;
            expect(spySend.calledOnceWith({ errorMessage: "ErrorMessage", errorStackTrace: "ErrorStackTrace" })).to.be.true;
        });
    });
});