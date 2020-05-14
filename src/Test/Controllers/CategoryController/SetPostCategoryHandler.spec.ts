import * as express from "express";
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { handleSetPostCategory } from '../../../WebApi/Controllers/CategoryController/index';

import ICategoryService from "../../../Application.Services/Category/ICategoryService";
import { CategoryServiceMOCK } from "../../Mocks/CategoryServiceMock";
import { PostServiceMOCK } from "../../Mocks/PostServiceMock";
import SetCategoryDTO from "../../../Domain/Dtos/Category/SetCategoryDTO";
import Post from "../../../Domain/Models/Post/Post";

describe('SetPostCategoryHandler', () => {
    let request: express.Request;
    let response: express.Response;
    let categoryService: ICategoryService;

    beforeEach(() => {
        response = {
            send: (body?: any) => {},
            json: (body?: any) => {},
            redirect: (body?: any) => {},
            status: (body?: any) => {}
        } as express.Response;
        request = {
            get: (name: string) => {},
            body: {
                username: 'username',
                password: 'password'
            },
            params: {},
            user: {}
        } as express.Request;
        categoryService = new CategoryServiceMOCK();
    });

    it('should return an object with success property set to true and msg property set to "Post Category Set" when setting the post\'s category', async() => {
        const setCategoryDTO: SetCategoryDTO = {
            Post_id: 1,
            Category_id: 1
        }
        const dummyPost = new Post(1, 'test title', 'test short_body','test body', 0, 1, '2019/06/01', "path/to/profile/image/url", 'path/to/image', 1);
        const postService = new PostServiceMOCK()
        const stubSetPostCategory = sinon.stub(categoryService, "setPostCategory").callsFake((postId: number, categoryId: number) => Promise.resolve(true));
        const stubGetPostByPostId = sinon.stub(postService, "getPostByPostId").callsFake((postId: number) => Promise.resolve(dummyPost));
        request.body = setCategoryDTO;
        request.user.id = dummyPost.id;
        const handler = handleSetPostCategory(request, response, categoryService, postService)
        const setCategory = await handler;

        stubSetPostCategory.restore();
        stubGetPostByPostId.restore();
        expect(stubSetPostCategory.calledOnceWith(setCategoryDTO.Post_id, setCategoryDTO.Category_id)).to.be.true;
        expect(stubGetPostByPostId.calledOnceWith(setCategoryDTO.Post_id)).to.be.true;
        expect(handler).to.be.instanceOf(Promise);
        expect(setCategory.success).to.equal(true);
        expect(setCategory.msg).to.deep.equal('Post Category Set');
    });

    it('should return an object with success property set to false and msg property set to "You are not allowed to set this post\'s category" when a user tries to set another user\'s post category', async() => {
        const setCategoryDTO: SetCategoryDTO = {
            Post_id: 1,
            Category_id: 1
        }
        const dummyPost = new Post(1, 'test title', 'test short_body','test body', 0, 1, '2019/06/01', "path/to/profile/image/url", 'path/to/image', 1);
        const anotherUserId = 2
        const postService = new PostServiceMOCK()
        const stubSetPostCategory = sinon.stub(categoryService, "setPostCategory").callsFake((postId: number, categoryId: number) => Promise.resolve(true));
        const stubGetPostByPostId = sinon.stub(postService, "getPostByPostId").callsFake((postId: number) => Promise.resolve(dummyPost));
        request.body = setCategoryDTO;
        request.user.id = anotherUserId;
        const handler = handleSetPostCategory(request, response, categoryService, postService)
        const setCategory = await handler;

        stubSetPostCategory.restore();
        stubGetPostByPostId.restore();
        expect(stubSetPostCategory.calledOnceWith(setCategoryDTO.Post_id, setCategoryDTO.Category_id)).to.be.false;
        expect(stubGetPostByPostId.calledOnceWith(setCategoryDTO.Post_id)).to.be.true;
        expect(handler).to.be.instanceOf(Promise);
        expect(setCategory.success).to.equal(false);
        expect(setCategory.msg).to.deep.equal('You are not allowed to set this post\'s category');
    });
});