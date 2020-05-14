import * as express from "express";
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { handleGetAllPosts } from '../../../WebApi/Controllers/PostsController/index';
import IPostService from "../../../Application.Services/Post/IPostService";
import { PostServiceMOCK } from "../../Mocks/PostServiceMock";
import Post from "../../../Domain/Models/Post/Post";

describe('GetAllPostsRequestHandler', () => {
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

    it('should return an object with a posts property and as value the post array response', async() => {
        const dummyPosts = [
            new Post(1, 'test title', 'test short_body','test body', 0, 1, '2019/06/01', "path/to/profile/image/url", 'path/to/image', 1),
            new Post(2, 'test title 2', 'test short_body 2','test body 2', 0, 1, '2019/06/01', "path/to/profile/image/url", 'path/to/image2', 2)
        ];
        const stubGetAllPosts = sinon.stub(postService, "getAllPosts").callsFake(() => Promise.resolve(dummyPosts));
        const handler = handleGetAllPosts(request, response, postService);
        const result = await handler;

        stubGetAllPosts.restore();
        expect(handler).to.be.instanceOf(Promise);
        expect(result.posts.length).equal(2);
        expect(result.posts).deep.equal(Post.toPostArrayResponse(dummyPosts));
    });
});