import * as express from "express";
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { handleAddPost } from '../../../WebApi/Controllers/PostsController/index';
import IPostService from "../../../Application.Services/Post/IPostService";
import { PostServiceMOCK } from "../../Mocks/PostServiceMock";
import AddPostDTO from "../../../Domain/Dtos/Post/AddPostDTO";

describe('AddPostRequestHandler', () => {
    let request: express.Request;
    let response: express.Response;
    let postService: IPostService;

    beforeEach(() => {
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
        postService = new PostServiceMOCK();
    });

    it('should return an object with success property set to true msg property set to "Post added" and postId property set to the inserted post id', async() => {
        const addPostDTO: AddPostDTO = {
            user_id: 1,
            title: 'test title',
            short_body: 'test short_body',
            body: 'test body',
            createdAt: '2019/06/01',
            imageUrl: 'path_to_image_url',
            categoryId: 1
        }
        request.body = addPostDTO;
        const stubAddPost = sinon.stub(postService, "addPost").callsFake(() => Promise.resolve({ insertId: 1}));
        const handler = handleAddPost(request, response, postService);
        const result = await handler;

        stubAddPost.restore();
        expect(handler).to.be.instanceOf(Promise);
        expect(result.postID!).equal(1);
        expect(result.success).equal(true);
        expect(result.msg).equal('Post added');
    });

    it('should return an object with success property set to false and msg property set to "Required fields are missing" when user_id is missing from the dto', async() => {
        const addPostDTO = {
            title: 'test title',
            short_body: 'test short_body',
            body: 'test body',
            createdAt: '2019/06/01',
            imageUrl: 'path_to_image_url',
            categoryId: 1
        } as AddPostDTO;
        request.body = addPostDTO;
        const spyAddPost = sinon.spy(postService, "addPost");
        const handler = handleAddPost(request, response, postService);
        const result = await handler;

        spyAddPost.restore();
        expect(spyAddPost.calledOnce).to.be.false;
        expect(handler).to.be.instanceOf(Promise);
        expect(result).to.deep.equal({ success: false, msg: "Required fields are missing"});
    });

    it('should return an object with success property set to false and msg property set to "Required fields are missing" when title is missing from the dto', async() => {
        const addPostDTO = {
            user_id: 1,
            short_body: 'test short_body',
            body: 'test body',
            createdAt: '2019/06/01',
            imageUrl: 'path_to_image_url',
            categoryId: 1
        } as AddPostDTO;
        request.body = addPostDTO;
        const spyAddPost = sinon.spy(postService, "addPost");
        const handler = handleAddPost(request, response, postService);
        const result = await handler;

        spyAddPost.restore();
        expect(spyAddPost.calledOnce).to.be.false;
        expect(handler).to.be.instanceOf(Promise);
        expect(result).to.deep.equal({ success: false, msg: "Required fields are missing"});
    });

    it('should return an object with success property set to false and msg property set to "Required fields are missing" when short_body is missing from the dto', async() => {
        const addPostDTO = {
            user_id: 1,
            title: 'test title',
            body: 'test body',
            createdAt: '2019/06/01',
            imageUrl: 'path_to_image_url',
            categoryId: 1
        } as AddPostDTO;
        request.body = addPostDTO;
        const spyAddPost = sinon.spy(postService, "addPost");
        const handler = handleAddPost(request, response, postService);
        const result = await handler;

        spyAddPost.restore();
        expect(spyAddPost.calledOnce).to.be.false;
        expect(handler).to.be.instanceOf(Promise);
        expect(result).to.deep.equal({ success: false, msg: "Required fields are missing"});
    });

    it('should return an object with success property set to false and msg property set to "Required fields are missing" when body is missing from the dto', async() => {
        const addPostDTO = {
            user_id: 1,
            title: 'test title',
            short_body: 'test short_body',
            createdAt: '2019/06/01',
            imageUrl: 'path_to_image_url',
            categoryId: 1
        } as AddPostDTO;
        request.body = addPostDTO;
        const spyAddPost = sinon.spy(postService, "addPost");
        const handler = handleAddPost(request, response, postService);
        const result = await handler;

        spyAddPost.restore();
        expect(spyAddPost.calledOnce).to.be.false;
        expect(handler).to.be.instanceOf(Promise);
        expect(result).to.deep.equal({ success: false, msg: "Required fields are missing"});
    });

    it('should return an object with success property set to false and msg property set to "Required fields are missing" when categoryId is missing from the dto', async() => {
        const addPostDTO = {
            user_id: 1,
            title: 'test title',
            short_body: 'test short_body',
            body: 'test body',
            createdAt: '2019/06/01',
            imageUrl: 'path_to_image_url',
        } as AddPostDTO;
        request.body = addPostDTO;
        const spyAddPost = sinon.spy(postService, "addPost");
        const handler = handleAddPost(request, response, postService);
        const result = await handler;

        spyAddPost.restore();
        expect(spyAddPost.calledOnce).to.be.false;
        expect(handler).to.be.instanceOf(Promise);
        expect(result).to.deep.equal({ success: false, msg: "Required fields are missing"});
    });

    it('should return an object with success property set to false and msg property set to "Title is too short. It should be at least 3 characters" when title is less than 3 characters', async() => {
        const addPostDTO = {
            user_id: 1,
            title: 'te',
            short_body: 'test short_body',
            body: 'test body',
            createdAt: '2019/06/01',
            imageUrl: 'path_to_image_url',
            categoryId: 1
        } as AddPostDTO;
        request.body = addPostDTO;
        const spyAddPost = sinon.spy(postService, "addPost");
        const handler = handleAddPost(request, response, postService);
        const result = await handler;

        spyAddPost.restore();
        expect(spyAddPost.calledOnce).to.be.false;
        expect(handler).to.be.instanceOf(Promise);
        expect(result).to.deep.equal({ success: false, msg: "Title is too short. It should be at least 3 characters"});
    });
});