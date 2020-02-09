import * as express from "express";
import * as sinon from 'sinon';
import * as chai from 'chai';
const expect = chai.expect;

import { handleGetPostsByUserId } from '../../../WebApi/Controllers/PostsController/index';
import IPostService from "../../../Application.Services/Post/IPostService";
import { PostServiceMOCK } from "../../Mocks/PostServiceMock";
import Post from "../../../Domain/Models/Post/Post";

describe('GetPostsByUserIdRequestHandler', () => {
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
            params: {},
            query: {}
        } as express.Request;
        postService = new PostServiceMOCK();
    });

    it('should return an object with a posts property and as value the posts array response when requesting the posts of a user by his/her id', async() => {
        const dummyPosts = [
            new Post(1, 'test title', 'test short_body','test body', 0, 1, '2019/06/01', "path/to/profile/image/url", 'path/to/image', 1),
            new Post(2, 'test title', 'test short_body','test body', 0, 2, '2019/06/01', "path/to/profile/image/url", 'path/to/image', 1)
        ]
        const userId = dummyPosts[0].user_id;
        const stubGetPostsByUserId = sinon.stub(postService, "getPostsByUserId").callsFake((userId: number) => Promise.resolve(dummyPosts));
        request.params.userId = userId;
        const handler = handleGetPostsByUserId(request, response, postService);
        const result = await handler;

        stubGetPostsByUserId.restore();
        expect(stubGetPostsByUserId.calledOnceWith(userId)).to.be.true;
        expect(handler).to.be.instanceOf(Promise);
        expect(result).deep.equal({ posts: Post.toPostArrayResponse(dummyPosts) });
    });
});