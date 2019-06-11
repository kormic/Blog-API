import * as express from "express";
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { handleAddCategory } from '../../../WebApi/Controllers/CategoryController/index';
import AddCategoryDTO from "../../../Domain/Dtos/Category/AddCategoryDTO";
import ICategoryService from "../../../Application.Services/Category/ICategoryService";
import { CategoryServiceMOCK } from "../../Mocks/CategoryServiceMock";
import User from "../../../Domain/Models/User/User";
import Role from "../../../Domain/Models/Role/Role";

describe('AddCategoryHandler', () => {
    let request: express.Request;
    let response: express.Response;
    let categoryService: ICategoryService;

    beforeEach(() => {
        const user = new User(
            1,
            Role.SuperHuman,
            "Test First Name",
            "Test Last Name",
            "test@test.com",
            "test_username",
            "test_pass",
            "test job_desc",
            "test address",
            11111111,
            "http://www.someurl.com",
            new Date()
        )
        response = {
            send: (body?: any) => {},
            json: (body?: any) => {},
            redirect: (body?: any) => {},
            status: (body?: any) => {}
        } as express.Response;
        request = {
            get: (name: string) => {},
            user: user,
            params: {}
        } as express.Request;
        categoryService = new CategoryServiceMOCK();
    });

    it('should return a promise with an object with property success set to true and msg "Category added" if the user has the appropriate role', async() => {
        const categoryToAdd: AddCategoryDTO = {
            Name: 'Test category',
            Description: 'Test description'
        };
        const stubAddCategory = sinon.stub(categoryService, "addCategory").callsFake(() => Promise.resolve());
        const handler = handleAddCategory(request, response, categoryService)
        const added = await handler;

        stubAddCategory.restore()
        expect(handler).to.be.instanceOf(Promise);
        expect(added).to.deep.equal({ success: true, msg: "Category added" });
    });

    it('should return a promise with an object with property success set to false and msg "You are not authorized for this action" when the user has the role of human', async() => {
        const categoryToAdd: AddCategoryDTO = {
            Name: 'Test category',
            Description: 'Test description'
        };
        (request.user as User).role = Role.Human;
        const stubAddCategory = sinon.stub(categoryService, "addCategory").callsFake(() => Promise.resolve());
        const handler = handleAddCategory(request, response, categoryService)
        const added = await handler;

        stubAddCategory.restore()
        expect(handler).to.be.instanceOf(Promise);
        expect(added).to.deep.equal({ success: false, msg: "You are not authorized for this action" });
    });
})