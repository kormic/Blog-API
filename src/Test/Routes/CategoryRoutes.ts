import "reflect-metadata";
//During the test the env variable is set to test
// process.env.NODE_ENV = 'test';
import * as express from 'express';
import { CategoryRoute } from '../../WebApi/Routes/CategoryRoutes';

import app from '../../../app';

import * as sinon from 'sinon';

//Require the dev-dependencies
import * as chai from 'chai';
import ICategoryService from '../../Application.Services/Category/ICategoryService';
import IPostService from '../../Application.Services/Post/IPostService';
import Category from '../../Domain/Models/Category/Category';
import { Container } from "inversify";
import { CreateContainer } from "../../Helpers/DI/DI";
import TYPES from "../../Helpers/DI/Types";
import * as CategoryHandlers from '../../WebApi/Controllers/CategoryController';
import { InversifyExpressServer, cleanUpMetadata } from "inversify-express-utils";

let expect = chai.expect;
let server;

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
        cleanUpMetadata();
        container = CreateContainer()
        categoryService = container.get(TYPES.ICategoryService);
        postService = container.get(TYPES.IPostService);
        categoryRoute = new CategoryRoute(categoryService, postService);
        server = new InversifyExpressServer(container).build().listen(3000, () => {
            done();
        });
    });

    afterEach((done) => server.close(() => done()));

    describe('success cases', () => {
        it('should return Category added when adding a category succeeds', async() => {
            const stubHandler = sinon.stub(CategoryHandlers, "handleAddCategory").callsFake(() => {
                return Promise.resolve({ success: true, msg: "Category Added" });
            })
            const spySend = sinon.spy(response, "send");
            const execute = await categoryRoute.addCategory(request, response);

            stubHandler.restore();
            expect(stubHandler.calledOnceWith(request, response, categoryService)).to.be.true;
            expect(spySend.calledOnceWith({ success: true, msg: "Category Added" })).to.be.true;
        });
        it('should return Category set when setting a category succeeds', async() => {
            const stubHandler = sinon.stub(CategoryHandlers, "handleSetPostCategory").callsFake(() => {
                return Promise.resolve({ success: true, msg: "Category set" });
            })
            const spySend = sinon.spy(response, "send");
            const execute = await categoryRoute.setCategoryToPost(request, response);

            stubHandler.restore();
            expect(stubHandler.calledOnceWith(request, response, categoryService)).to.be.true;
            expect(spySend.calledOnceWith({ success: true, msg: "Category set" })).to.be.true;
        });
        it('should return all categories when calling the categories endpoint', async() => {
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
        it('should return an error when a user that has the role Human tries to add a category', async() => {
            const stubHandler = sinon.stub(CategoryHandlers, "handleSetPostCategory").callsFake(() => {
                return Promise.resolve({ success: false, msg: "You are not authorized for this action" });
            })
            const spySend = sinon.spy(response, "send");
            const execute = await categoryRoute.setCategoryToPost(request, response);

            stubHandler.restore();
            expect(stubHandler.calledOnceWith(request, response, categoryService)).to.be.true;
            expect(spySend.calledOnceWith({ success: false, msg: "You are not authorized for this action" })).to.be.true;
        });
        it('should return an error when a user tries to set the category of a post and the service fails to set it', async() => {
            const stubHandler = sinon.stub(CategoryHandlers, "handleSetPostCategory").throws({ message: "ErrorMessage", stack: "ErrorStackTrace" });
            const spySend = sinon.spy(response, "send");
            const execute = await categoryRoute.setCategoryToPost(request, response);

            stubHandler.restore();
            expect(stubHandler.calledOnceWith(request, response, categoryService, postService)).to.be.true;
            expect(spySend.calledOnceWith({ errorMessage: "ErrorMessage", errorStackTrace: "ErrorStackTrace" })).to.be.true;
        });
    });
});